import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships the speech atlas and downloadable cleaned transcript", async () => {
  const [page, atlas, layout, transcript] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/speech-atlas.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(
      new URL("public/downloads/wang-jian-waic-2026-cleaned-transcript.md", root),
      "utf8",
    ),
  ]);

  assert.match(page, /SpeechAtlas/);
  assert.match(layout, /王坚 WAIC 2026/);
  assert.match(atlas, /Caltech/);
  assert.match(atlas, /约 150 万/);
  assert.match(atlas, /NEOWISE/);
  assert.match(atlas, /GeoGPT/);
  assert.match(atlas, /70% 还是 75%/);
  assert.match(atlas, /联合国单独认证 GeoGPT/);
  assert.match(transcript, /不是官方逐字稿/);
  assert.match(transcript, /潜在新天体候选/);
});

test("ships all referenced editorial images", async () => {
  await Promise.all([
    access(new URL("public/images/01-science-data-native.jpg", root)),
    access(new URL("public/images/02-kuhn-paradigm.jpg", root)),
    access(new URL("public/images/02-neowise-case.jpg", root)),
    access(new URL("public/images/03-spectrum-data.jpg", root)),
  ]);
});
