# Analysis 014 — Audit of live extraction and dependency-fetch correction

## Input artifact
- Uploaded file: `EGP_EMPIRE_LIVE_EXTRACTION.txt`
- GitHub path: repository root
- Extraction timestamp: `2026-12-04T08:11:19.684Z`
- Main URL recorded by extraction: `https://egp-empire.pages.dev/assets/index-BklVzDTD.js`
- Declared dependencies: 22
- Uploaded text length: 1,536,900 characters (file metadata size reported by GitHub: 1,645,811 bytes)

## Confirmed successful part: main bundle
The extracted main bundle section was compared character-for-character with repository file `index-BklVzDTD.js`:
- Both contain exactly 1,395,736 characters.
- Exact text comparison: MATCH.
- Extraction SHA-256 recorded in the upload: `87f0749b4f41d0292cc44d71fe10e79f0e94e92520f5d9d3a862db1bfef2b9a4`.
- Therefore the uploaded main bundle is the same source already documented in Analysis 012/013, not a new main-bundle revision.

## Critical extraction defect: all 22 dependency downloads are invalid
The extraction script built dependency URLs using:
`new URL("assets/" + name, mainUrl)`

Because `mainUrl` already points inside `/assets/`, this produces URLs such as:
`https://egp-empire.pages.dev/assets/assets/AdminAnalyticsModal-CkNpUyVJ.js`

The correct sibling URL is:
`new URL(name, mainUrl)`
or
`new URL("./" + name, mainUrl)`

Evidence from all 22 dependency sections:
- Every reported HTTP status is 200, but HTTP 200 alone does not prove a JavaScript response.
- Every dependency reports the same size: 6,880 bytes.
- Every dependency reports the same SHA-256: `d7277e0b037d23cefc8e9076762f9a3d1f29e517e6b8caba4c784e4a8f6cedf8`.
- Every dependency body begins with `<!doctype html>` and contains the game's HTML shell, not JavaScript.
- The server's SPA fallback returned the same HTML page for each malformed path.

Therefore none of the 22 feature chunks was actually retrieved in this upload. Their filenames remain valid as entries in the main bundle's Vite dependency map, but their contents, exports, RPC calls, and behavior remain uninspected. Do not cite the 6,880-byte HTML bodies as chunk source code.

## Corrected fetch loop
Use this corrected URL construction in the extraction script:

```js
for (const name of assets) {
  const url = new URL(name, mainUrl).href;

  try {
    const res = await fetch(url);
    const contentType = res.headers.get("content-type") || "";
    const body = await res.text();

    const looksLikeHtml =
      /text\/html/i.test(contentType) ||
      /^\s*<!doctype html/i.test(body) ||
      /^\s*<html/i.test(body);

    results.push({
      name,
      url: res.url,
      status: res.status,
      contentType,
      size: new Blob([body]).size,
      sha256: await hash(body),
      validJavaScript:
        res.ok && !looksLikeHtml &&
        /(javascript|ecmascript)/i.test(contentType),
      text: body
    });
  } catch (e) {
    results.push({
      name, url, status: "FETCH_ERROR",
      error: String(e), validJavaScript: false
    });
  }
}
```

Before accepting a chunk, require all of the following:
1. HTTP success.
2. Final URL ends with the expected asset filename (not `/assets/assets/`).
3. Response is not HTML.
4. Content type is JavaScript, or the body passes a cautious JavaScript-content check if the host omits the content type.
5. Hash and byte length are recorded per file; repeated identical hashes should be investigated rather than assumed to be valid.

## Current conclusions
- [x] Read the uploaded extraction from GitHub without requiring the user to upload it into chat.
- [x] Confirmed the main bundle is byte-for-byte/text-for-text identical to the repository's existing `index-BklVzDTD.js`.
- [x] Confirmed all 22 dependency response bodies are HTML fallback pages, not JavaScript.
- [x] Identified and documented the URL-construction bug.
- [ ] Re-run extraction with corrected sibling URL construction.
- [ ] Verify 22 actual JavaScript responses and archive them.
- [ ] Analyze feature chunks individually, starting with economically or strategically relevant systems.
- [ ] Continue analysis only; do not implement automation until the owner explicitly says «خلصت».

## Scope note
This audit does not invalidate the earlier analyses of the main bundle. It only rejects the 22 purported downloaded chunk bodies from this extraction attempt.
