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

## Visual assets
These higher-resolution assets are already present in `assets/`:
- `hero.webp` — THEERAM cover image
- `experience-grid.webp` — six experience frames
- `process-board.webp` — spatial layout and Unreal blueprint montage

Two additional deck-matched assets are referenced by the updated page and need to be added to the same `assets/` folder:
- `closing.webp` — full-width closing background from pitch deck page 6
- `enter-explore-interact.webp` — annotated Uruli information panel from pitch deck page 5

The chat's **THEERAM_New_Deck_Images.zip** contains exactly these two new files in the correct `assets/` folder. Keep the filenames unchanged. After committing them to `main`, GitHub Pages should redeploy automatically. Hard-refresh with Ctrl + F5 to bypass cached images.

## Media note
The YouTube film is embedded directly. The Windows `.exe` is intentionally not included; a Windows executable cannot run as a browser-based experience.
