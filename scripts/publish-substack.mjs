#!/usr/bin/env node
/**
 * Push one MDX post to Substack as a DRAFT. Publishing (and therefore emailing
 * subscribers) stays a human action in Substack's own editor — there is no
 * unsend, and the code blocks need eyeballing first (see "lossy" below).
 *
 *   npm run publish:substack -- <slug>
 *   npm run publish:substack -- <slug> --dry-run    # print the payload, send nothing
 *   npm run publish:substack -- --self-check        # assert the converter still works
 *
 * Needs .env.local:
 *   SUBSTACK_SID=<value of the substack.sid cookie from your logged-in browser>
 *   SUBSTACK_PUBLICATION=<subdomain, e.g. "vnet" for vnet.substack.com>
 *
 * ponytail: Substack has no public write API. The request in `createDraft` is
 * reverse-engineered from their private endpoints and is the ONE thing here that
 * can rot — session cookies expire on their own and die on logout/password
 * change. If this starts 4xx-ing, fix `createDraft` and `toProseMirror`; the
 * rest of the script is ordinary file handling. Upgrade path if it rots often:
 * Substack Gateway OSS (Python) or apisubstack.com ($9/mo), both cookie-auth too.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

/** Node types we drop on the floor, reported so you know what to fix by hand. */
const lossy = [];

function inline(nodes, marks = []) {
  const out = [];
  const withMarks = (text) =>
    marks.length ? { type: "text", text, marks } : { type: "text", text };

  for (const node of nodes) {
    switch (node.type) {
      case "text":
        if (node.value) out.push(withMarks(node.value));
        break;
      case "strong":
        out.push(...inline(node.children, [...marks, { type: "strong" }]));
        break;
      case "emphasis":
        out.push(...inline(node.children, [...marks, { type: "em" }]));
        break;
      case "delete":
        out.push(...inline(node.children, [...marks, { type: "strikethrough" }]));
        break;
      case "inlineCode":
        out.push({ type: "text", text: node.value, marks: [...marks, { type: "code" }] });
        break;
      case "link":
        out.push(
          ...inline(node.children, [...marks, { type: "link", attrs: { href: node.url } }]),
        );
        break;
      case "break":
        out.push(withMarks(" "));
        break;
      default:
        if (node.children) out.push(...inline(node.children, marks));
        else if (node.value) out.push(withMarks(node.value));
        else lossy.push(node.type);
    }
  }
  return out;
}

function blocks(nodes) {
  const out = [];
  for (const node of nodes) {
    switch (node.type) {
      case "paragraph": {
        const content = inline(node.children);
        if (content.length) out.push({ type: "paragraph", content });
        break;
      }
      case "heading": {
        const content = inline(node.children);
        if (content.length) {
          out.push({ type: "heading", attrs: { level: node.depth }, content });
        }
        break;
      }
      case "blockquote":
        out.push({ type: "blockquote", content: blocks(node.children) });
        break;
      case "list":
        out.push({
          type: node.ordered ? "ordered_list" : "bullet_list",
          content: node.children.map((item) => ({
            type: "list_item",
            content: blocks(item.children),
          })),
        });
        break;
      case "code":
        // Accepted loss: Substack's code support is thin, so highlighting and
        // sometimes the monospace block itself do not survive. Check the draft.
        out.push({
          type: "code_block",
          attrs: { language: node.lang ?? null },
          content: node.value ? [{ type: "text", text: node.value }] : [],
        });
        break;
      case "thematicBreak":
        out.push({ type: "horizontal_rule" });
        break;
      default: {
        const content = inline([node]);
        if (content.length) out.push({ type: "paragraph", content });
        else lossy.push(node.type);
      }
    }
  }
  return out;
}

/** Markdown source -> Substack's ProseMirror draft_body document. */
function toProseMirror(markdown) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  return { type: "doc", content: blocks(tree.children) };
}

async function createDraft({ publication, sid, title, subtitle, doc }) {
  const origin = `https://${publication}.substack.com`;
  const res = await fetch(`${origin}/api/v1/drafts`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie: `substack.sid=${sid}`,
      origin,
      referer: `${origin}/publish/post`,
    },
    body: JSON.stringify({
      draft_title: title,
      draft_subtitle: subtitle,
      draft_body: JSON.stringify(doc),
      audience: "everyone",
      type: "newsletter",
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Substack returned ${res.status}. Cookie expired, or the private API moved.\n${body.slice(0, 500)}`,
    );
  }
  return res.json();
}

function selfCheck() {
  const doc = toProseMirror(
    [
      "# Title",
      "",
      "Some **bold** and a [link](https://x.test).",
      "",
      "- one",
      "- two",
      "",
      "```ts",
      "const a = 1;",
      "```",
      "",
      "> quoted",
    ].join("\n"),
  );
  const types = doc.content.map((n) => n.type);
  assert.deepEqual(types, ["heading", "paragraph", "bullet_list", "code_block", "blockquote"]);
  assert.equal(doc.content[0].attrs.level, 1);
  assert.deepEqual(doc.content[1].content[1].marks, [{ type: "strong" }]);
  assert.deepEqual(doc.content[1].content[3].marks, [
    { type: "link", attrs: { href: "https://x.test" } },
  ]);
  assert.equal(doc.content[2].content.length, 2);
  assert.equal(doc.content[3].content[0].text, "const a = 1;");
  assert.equal(doc.content[3].attrs.language, "ts");
  console.log("self-check ok");
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-check")) return selfCheck();

  const dryRun = args.includes("--dry-run");
  const slug = args.find((a) => !a.startsWith("--"));
  if (!slug) {
    console.error("usage: npm run publish:substack -- <slug> [--dry-run]");
    process.exit(1);
  }

  const file = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) {
    console.error(`no such post: ${file}`);
    process.exit(1);
  }

  // The script stamps substackId back into this file, so it must start clean —
  // otherwise the stamp lands mixed into unrelated edits and can't be reviewed.
  const dirty = execFileSync("git", ["status", "--porcelain", "--", file], {
    encoding: "utf8",
  }).trim();
  if (dirty && !dryRun) {
    console.error(`${slug}.mdx has uncommitted changes — commit them first.`);
    process.exit(1);
  }

  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);

  if (data.substackId) {
    console.error(
      `${slug} is already on Substack (substackId: ${data.substackId}). ` +
        `Delete that field to push a second copy.`,
    );
    process.exit(1);
  }

  const doc = toProseMirror(content);
  if (lossy.length) {
    console.warn(`dropped nodes (check the draft): ${[...new Set(lossy)].join(", ")}`);
  }

  if (dryRun) {
    console.log(JSON.stringify(doc, null, 2));
    return;
  }

  process.loadEnvFile?.(".env.local");
  const sid = process.env.SUBSTACK_SID;
  const publication = process.env.SUBSTACK_PUBLICATION;
  if (!sid || !publication) {
    console.error("set SUBSTACK_SID and SUBSTACK_PUBLICATION in .env.local");
    process.exit(1);
  }

  const draft = await createDraft({
    publication,
    sid,
    title: data.title,
    subtitle: data.excerpt ?? "",
    doc,
  });

  const id = String(draft.id);
  fs.writeFileSync(
    file,
    raw.replace(/^---\n([\s\S]*?)\n---/, (_m, fm) => `---\n${fm}\nsubstackId: "${id}"\n---`),
  );

  console.log(`draft created: https://${publication}.substack.com/publish/post/${id}`);
  console.log(`stamped substackId into ${slug}.mdx — commit it.`);
  console.log(
    `review the code blocks, hit publish yourself, then paste the public URL ` +
      `into substackUrl to point the canonical there.`,
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
