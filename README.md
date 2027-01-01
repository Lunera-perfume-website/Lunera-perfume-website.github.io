# Lunéra homepage prototype

An interactive homepage where scrolling creates a perfume: choose notes, strength and a name, spray it, then add it to the bag or order a free test kit.

Plain HTML, CSS and JavaScript. There is nothing to install or build, and no keys or passwords are needed.

## Run it on your computer

Double-click `index.html`. The bottle, smoke and ingredients load from `offline.js` in this case, so keep that file next to it.

To see it exactly as a website would serve it, start a small local server in this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. With Node.js installed, `npx serve` works too.

## What is in the folder

| Path | What it holds |
| --- | --- |
| `index.html` | Page content and all styles |
| `data.js` | Fragrance families, notes and strengths |
| `app.js` | The scroll steps and the perfume builder |
| `gl.js` | Bottle, smoke, liquid and spray drawing (WebGL) |
| `sound.js` | Music and sounds |
| `shop.js` | Ready-made perfumes and the bag |
| `checkout.js` | Free test kit and checkout |
| `offline.js` | Picture copies for opening the page by double-click. Websites never load it. If you change a picture in `f/` or `i/`, this file needs the new one too |
| `f/` | 176 bottle animation frames |
| `i/` | Ingredient, product and background pictures |
| `fonts/` | Bon Vivant web fonts |

Keep the folder names as they are. The page looks for them by name.

## Put it on GitHub

Create an empty repository on GitHub first (Private, with no README, .gitignore or licence). Then run this in this folder, with your own address in the fourth line:

```
git init -b main
git add .
git commit -m "Add Lunéra homepage prototype"
git remote add origin https://github.com/YOUR-NAME/lunera-homepage.git
git push -u origin main
```

## Send a later change

```
git add .
git commit -m "Describe the change"
git push
```

## Before launch

- Bon Vivant is a commercial font. Buy a web licence before the site goes live, and keep the repository private.
- Checkout is a demo. Nothing is charged, sent or stored on a server. A real shop needs a payment provider and an order system.
- Remove the sample customer details (`SAMPLE` in `checkout.js`).
- Ingredient photos are placeholders, and prices and perfume names are proposals.
- The small text font (Manrope) loads from Google Fonts.
