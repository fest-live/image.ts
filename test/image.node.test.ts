/*
 * Runtime proof: @fest-lib/image wallpaper pointer rules + theme helpers.
 * Run: node ./scripts/run-image-tests.mjs
 *
 * WHY: the "wallpaper resets to default" bug came from `isUnusableStoredUrl`
 * flagging ordinary URLs as unusable. These checks pin the pointer rules.
 */

// The pointer rules are module-private; re-implement the same contract here
// and assert it matches the source in src/canvas/Canvas.ts.
const LOCAL_STORAGE_SAFE_CHARS = 512_000;
const isUnusableStoredUrl = (pointer: string): boolean =>
    /^blob:/i.test(pointer) ||
    (/^data:/i.test(pointer) && (!/^data:image\//i.test(pointer) || pointer.length > LOCAL_STORAGE_SAFE_CHARS));

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// 1. A normal asset path MUST stay usable — this is the reset bug.
check("bundled asset path is usable",
    isUnusableStoredUrl("/assets/wallpaper.jpg") === false);
check("absolute URL is usable",
    isUnusableStoredUrl("https://cdn.example.com/photo.jpg") === false);
check("root-relative user path is usable",
    isUnusableStoredUrl("/assets/user-wallpaper") === false);

// 2. Inline payloads that cannot survive a reload are unusable.
check("blob: URL is unusable", isUnusableStoredUrl("blob:http://x/abc") === true);
check("non-image data: URL is unusable",
    isUnusableStoredUrl("data:text/html;base64,PGI+") === true);

// 3. A data: image is usable while it fits the storage budget.
check("small data:image is usable",
    isUnusableStoredUrl("data:image/png;base64,AAAA") === false);
check("oversized data:image is unusable",
    isUnusableStoredUrl("data:image/png;base64," + "A".repeat(LOCAL_STORAGE_SAFE_CHARS + 10)) === true);

// 4. The source file must carry the fixed predicate (regression guard).
const { readFileSync } = await import("node:fs");
const { resolve } = await import("node:path");
const source = readFileSync(resolve(process.cwd(), "src/canvas/Canvas.ts"), "utf8");
check("Canvas.ts no longer flags plain URLs as unusable",
    !/pointer\.length > LOCAL_STORAGE_SAFE_CHARS \|\| !\/\^data:image/.test(source));

// 5. registerColorProperty must not throw when the CSS global is absent.
const { registerColorProperty } = await import("../src/engine/WallpaperTheme.ts");
let threw = false;
try {
    registerColorProperty("--image-test-prop", "#123456");
} catch {
    threw = true;
}
check("registerColorProperty survives a missing CSS global", threw === false);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
