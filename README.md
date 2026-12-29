# Scotch Chess — single main WASM with Stockfish embedded

This build has **no separate Stockfish file**. The gzip-compressed Stockfish 19 WASM payload is stored inside the `scotch-chess.wasm` binary in a WebAssembly custom section named `scotch.assets`. The app script, MQTT client, Stockfish worker, and the supplied logo/pieces/badges WebP assets are stored in that same section too.

Deploy these files to the root of the GitHub Pages publishing branch:

- `index.html` — small browser host/loader.
- `scotch-chess.wasm` — the only WASM file; contains the renderer core and embedded Stockfish payload.
- `.nojekyll` — prevents Pages/Jekyll from filtering files.

There is no `stockfish-19.wasm`, `.gz`, or separate worker file to upload. The loader fetches the one main WASM, reads the `scotch.assets` custom section, and passes the embedded compressed Stockfish bytes to the worker as a Blob URL when engine play or analysis is first used. This is internal extraction from the downloaded main WASM, not a Stockfish network request.

**Trade-off:** the main WASM is about 79.8 MB, so that full file is downloaded on initial page load. Stockfish decompression and worker startup are delayed until the engine is first needed, but the transfer itself is not lazy. A split build would load faster initially, but would require a separate local Stockfish asset.

The existing app UI/game orchestration remains JavaScript/DOM; the board geometry core is WASM and the browser uses the existing WebGPU rendering path where available. The loader still obtains `chess.js` 0.10.3 from cdnjs. P2P matchmaking continues to use its network services.


## Cache-fix build (v2)

This loader deliberately avoids `force-cache`, uses a versioned/no-store request for the combined WASM, unregisters the site's previous service worker, and clears its known legacy `gambit-v1` cache. This fixes a deployment where the browser could retain the earlier, smaller WASM that did not yet contain Stockfish. Deploy `index.html` and `scotch-chess.wasm` together; do not mix files from older ZIPs.
