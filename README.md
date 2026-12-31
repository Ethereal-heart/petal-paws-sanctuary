# Petal Paws Sanctuary

An original cosy sanctuary-building game. Static HTML, CSS and JavaScript; no build command is required.

## Hosting on GitHub Pages

Publish the main branch, root directory, in the repository's **Settings → Pages**. The .nojekyll file ensures all bundled game assets are served as static files. The game uses relative URLs, so it works as a project site.

Game progress is stored in the browser on the current website's origin. To move progress from another website or device, export a save from the game's Settings and import it on the new website. Do not commit personal save backups to this repository.

Artwork and audio are original assets prepared for Petal Paws Sanctuary. No open-source licence is granted by this README.

## Community visits

The Community menu creates read-only sanctuary postcards. A visit link contains
a compressed visual snapshot in the URL fragment, not a complete save. Large
sanctuaries can be shared as a postcard JSON file; open it through Community,
not Settings. No trade, editing or progression is possible in the guest view.
The original save is neither loaded nor updated while visiting. Visiting from a
file or a pasted link uses session storage only for the postcard. These visits
are snapshots, not live multiplayer: a public directory, likes, and live updates
would require an authenticated shared database and access rules.

## Performance

Settings → Graphics & performance offers Balanced (default, 30 fps target),
Smooth (60 fps target and up to 2x pixel density) and Low power (24 fps target
and 1x pixel density). These affect the world canvas only, not animal art,
minigame gameplay, breeding, progress, or save format. Balanced automatically limits pixel density further on mobile touch devices. Sprite atlases decode
on demand with a bounded queue; terrain and visibility are cached and reused
until camera/layout changes. Large maps do not need to render offscreen
habitats, residents, or lights each frame.
