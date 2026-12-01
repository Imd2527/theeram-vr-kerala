# THEERAM — The Journey Before Arrival

A responsive single-page showcase for THEERAM, an immersive VR pre-visit cultural orientation experience for Kerala.

## Website structure
- Project insight and concept
- Six experience stages: Arrive, Orient, Set Sail, Discover, Paint & Understand, Watch & Decode
- How it works, including the annotated Uruli information panel from the pitch deck
- Behind the Scenes (spatial layouts and Unreal Engine blueprint work)
- Experience film
- Closing statement and visual

## Run locally
Open `index.html` in a browser. The website uses plain HTML, CSS and JavaScript; no build step or framework is required.

## Publish with GitHub Pages
1. Open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. The expected URL is `https://imd2527.github.io/theeram-vr-kerala/`.

## Final visual assets
The latest HTML and CSS are committed. The matching high-resolution visual replacement bundle should be uploaded to the existing `assets/` folder. Keep the filenames unchanged:

- `hero.webp` — supplied THEERAM cover
- `closing.webp` — full-width closing image from pitch deck page 6
- `enter-explore-interact.webp` — annotated Uruli panel from pitch deck page 5
- `experience-grid.webp` — six original experience frames
- `process-board.webp` — spatial layout and Unreal blueprint montage

After committing these five files, GitHub Pages will redeploy automatically. Hard-refresh with Ctrl + F5 to bypass cached images.

## Media note
The YouTube film is embedded directly. The Windows `.exe` is intentionally not included; a Windows executable cannot run as a browser-based experience.
