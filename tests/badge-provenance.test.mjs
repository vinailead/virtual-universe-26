import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the recorded upstream revision matches the committed bundle", async () => {
    const base = new URL("../.github/extensions/badge-simulator/web/", import.meta.url);
    const { revision } = JSON.parse(await readFile(new URL("BUILD_INFO.json", base), "utf8"));
    assert.match(revision, /^[a-f0-9]{40}$/);
    const bundle = await readFile(new URL("simulator.js", base), "utf8");
    assert.ok(bundle.startsWith(`// Built from badger/badger.github.io@${revision} by build.mjs.`));
});
