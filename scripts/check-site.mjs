// Checks the static page for problems that would break it in the browser.
import { readFileSync, existsSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const css = readFileSync("index.css", "utf8");
const failures = [];

function check(condition, message) {
  if (condition) {
    console.log(`ok   ${message}`);
  } else {
    failures.push(message);
    console.log(`FAIL ${message}`);
  }
}

check(/<html lang="[a-z-]+">/i.test(html), "html element declares a language");
check(/<meta charset="utf-8">/i.test(html), "page declares UTF-8");
check(/name="viewport"/.test(html), "page has a viewport meta tag");
check(!/fbcdn\.net/.test(css + html), "no expired Facebook CDN image URL remains");
check(!/(?:src|href)="\/\//.test(html), "no protocol relative asset URLs");
check(!/<script/i.test(html), "no unused script tags");
check(/id="mc-embedded-subscribe-form"/.test(html), "Mailchimp signup form is present");
check(/div#mc_embed_signup \.button/.test(css), "button placement overrides the Mailchimp margin rule");

const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^https?:\/\//.test(ref)) continue;
  check(existsSync(ref), `local file ${ref} exists`);
}
for (const ref of [...css.matchAll(/url\("?(?!data:)([^"')]+)"?\)/g)].map((m) => m[1])) {
  if (/^https?:\/\//.test(ref)) continue;
  check(existsSync(ref), `local file ${ref} referenced from CSS exists`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log("\nAll checks passed");
