Realms of George · Interactive CV

A pixel-art, top-down 2D interactive CV. Walk a little grey-haired hero around a fantasy world, and enter each house to read a section of my résumé.

Live: https://YOUR-USERNAME.github.io/YOUR-REPO/

Worlds

Pick one at the start:

	World	Notes
🧙	Middle-earth (Lord of the Rings)	Sauron's tower looms over the inactive village
⚡	Wizarding World (Harry Potter)	The Dark Mark appears in the sky
🐉	Westeros (Game of Thrones)	The Night King rises near the weirwood
🚲	Hawkins (Stranger Things)	Toggle the Upside Down; Vecna awaits

Each world has its own houses, rooms, music-free atmosphere, welcome quotes on the road sign, a boat to the Contact page, a flying mount to a hidden island, and roaming creatures (Nazgûl, owls, dragons, demodogs).

How to explore
Move: arrow keys / WASD (on touch screens, the on-screen D-pad)
Enter a house: walk into its door
Contact: step on the pier and sail away
Island: follow the glowing dotted path and take flight
Menu: tap the face button (top right) to jump to a section, change world, or toggle snow
❄ Snow falls automatically from Dec 1 to Jan 6 (Auto / On / Off in the menu)

The world fills the whole screen on any device and rebuilds when the orientation changes.

Tech

Plain static HTML, CSS and JavaScript on a <canvas>. No frameworks, no build step, no dependencies. All art is drawn in code.

index.html      page shell
style.css       styles and theme colours
content.js      ← YOUR CV DATA (edit this)
data.js         storage and helpers
draw.js         pixel-art drawing helpers
world.js        procedural, responsive world generator
themes.js       theme registry
theme-*.js      one file per world (lotr, hp, got, st)
editor.js       built-in editor and export
game.js         engine: movement, rooms, sailing, flying, snow
Run locally
bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
python3 -m http.server 8000
# open http://localhost:8000

Opening index.html directly also works.

Edit the content

Option A – by hand: edit content.js (name, site title, sections, contact, snow dates) and commit.

Option B – built-in editor:

Open the site with #edit at the end of the URL, e.g. https://YOUR-USERNAME.github.io/YOUR-REPO/#edit
Face button → ✎ Edit
Change sections, optionally sync your public GitHub repos into the Repositories section
Export all → copy the generated code → replace the contents of content.js → commit

The editor is hidden from visitors. Anything a visitor edits stays in their own browser only.

Deploy to GitHub Pages
Push these files to a public repository
Settings → Pages → Build and deployment
Source: Deploy from a branch, branch main, folder / (root)
After a minute the site is live at https://YOUR-USERNAME.github.io/YOUR-REPO/
Credits

Designed and built by Georgios Chatzipapas. Lord of the Rings, Harry Potter, Game of Thrones and Stranger Things are trademarks of their respective owners; this is a fan-style, non-commercial homage.

© Georgios Chatzipapas. All rights reserved.
