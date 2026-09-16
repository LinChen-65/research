# Lin Chen — Personal Website

Static site hosted on GitHub Pages. No backend, no secrets in the code.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Home / Introduction |
| `publications.html` | Publications (with research-field filter + search) |
| `cv.html` / `cv.pdf` | CV |
| `misc.html` | Miscellaneous (embeds the city map) |
| `city-map.html` | **Public, read-only** city footprint map. Reads `cities.json`. |
| `city-map-editor.html` | **Local-only** editor for the city map. Not used by visitors. |
| `cities.json` | The city data (source of truth for the map). |
| `photos/` | Photos shown in city tooltips. |
| `style.css` / `script.js` | Shared styles / publications filter logic. |

## Editing the city map ("Traces on Earth")

The public map is **read-only** — no password, no keys, nothing to leak. You edit
the data locally with a graphical editor, then push.

> Requires a **Chromium browser** (Chrome, Edge, or Arc) — it uses the browser's
> File System Access API to write files directly into your local repo folder.

### Steps

1. **Serve the folder locally.** In the repo directory, run:
   ```bash
   python3 -m http.server 8765
   ```
   (The File System Access API only works over `http://localhost` or `https://`,
   not by double-clicking the file.)

2. **Open the editor:** `http://localhost:8765/city-map-editor.html`

3. Click **📂 Open Repo Folder to Edit** (bottom-left) and select this repo's
   folder. Grant write permission when prompted.

4. Edit:
   - **Add a city:** use the search box (top-right) and click a result, or
     double-click anywhere on the map to drop a custom point.
   - **Edit / delete:** click an existing city dot.
   - **Photo:** click **📷 Upload** — the image is compressed and written into
     `photos/`, and the city is linked to it automatically.
   - **Your name:** edit the field under the title.

   Every change is saved **immediately** to `cities.json` (and `photos/`) on disk.

5. **Publish:**
   ```bash
   git add cities.json photos/
   git commit -m "Update city map"
   git push
   ```

That's it — the public map picks up the new `cities.json` after GitHub Pages
redeploys (usually 1–2 minutes; hard-refresh if your browser caches the old one).

### `cities.json` format

```json
{
  "name": "Lin",
  "cities": [
    {
      "name": "Hong Kong",
      "country": "China",
      "cc": "HK",
      "lat": 22.27832,
      "lng": 114.17469,
      "cat": "lived",          // "lived" | "traveled" | "transit"
      "desc": "Spent ~5y ...",  // optional
      "photo": "photos/hk-123.jpg"  // optional; relative path or URL
    }
  ]
}
```

You can also hand-edit `cities.json` directly if you prefer.
