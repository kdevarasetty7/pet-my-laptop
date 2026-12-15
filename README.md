# Pet My Laptop 🐾

Tiny blocky animals that live in your browser. They walk along the bottom of the window, climb the sides, jump onto things on the page and politely ask you to pet them.

**[Try the live demo](https://kdevarasetty7.github.io/pet-my-laptop/)** (no install needed)

![Blocky animals walking, climbing and jumping between ledges](demo.gif)

Works with **Chrome**, **Edge** and **Firefox**.

## Meet the buddies

🦊 Fox · 🐸 Frog · 🐱 Cat · 🐰 Bunny · 🦆 Duck · 🐼 Panda · 🐧 Penguin · 🐢 Turtle · 🐷 Pig · Axolotl

All of them are original pixel designs made for this project.

## What they can do

- Walk, climb the window edges and hang out upside down along the top
- Jump onto pictures, headings, buttons and other boxes
- Ask for pets, and send up hearts when they get one
- Be picked up, dragged and thrown
- Bump into each other, if you turn on **Collide**

## Install

First click **Code → Download ZIP** and unzip it.

| Browser | Steps |
| --- | --- |
| Chrome | Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, pick the folder |
| Edge | Open `edge://extensions`, turn on **Developer mode**, click **Load unpacked**, pick the folder |
| Firefox 140+ | Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, pick `manifest.json` |

When you pick the folder, make sure you can see `manifest.json` inside it. GitHub's zip often has a folder inside a folder, so you may need to open it once and pick the inner one.

Refresh any tabs that were already open. Firefox removes temporary add-ons when it closes.

## How to play

Click the extension's icon in your toolbar.

| Control | What it does |
| --- | --- |
| Add buddy | Adds an animal (up to 10) |
| Remove all | Clears every buddy |
| Animal and size menus | Change who it is and how big |
| Baby | Makes a mini version |
| Collide | Buddies turn around when they meet |
| Sound | A little chirp when you pet one |
| Edit terrain | Pick which boxes on a site they can stand on |
| Clear terrain | Forget your picks for this site |

### Terrain editor

1. Open a website and click **Edit terrain**.
2. Click a box to select it. It gets a dashed green outline. Click it again to unselect.
3. Press **Esc** or click **Done**.

Your picks are remembered for each site.

## Troubleshooting

- **"Manifest file is missing or unreadable"?** You picked a folder that doesn't directly contain `manifest.json`. Open it and pick the inner folder instead. If it's in OneDrive, right-click it and choose **Always keep on this device**, or move it somewhere like `C:\pet-my-laptop`.
- **No animals?** Refresh the page, and check that you have at least one buddy in the menu.
- **Still none?** Browsers block extensions on their own pages, such as settings and extension stores.
- **Animals not moving?** If your computer is set to reduce motion, they stay still.
- **Stuck somewhere odd?** Drag it to a new spot.

## Privacy

Your settings and pet count are saved in your browser. The extension sends no data anywhere.

## Project files

| File | Purpose |
| --- | --- |
| `manifest.json` | Tells the browser about the extension |
| `content.js` | Animals, movement and terrain editor |
| `popup.html`, `popup.css`, `popup.js` | Toolbar menu |
| `index.html`, `demo.css`, `demo.js`, `demo-setup.js` | Live demo page |
| `16.png`, `48.png`, `128.png` | Icons |

No build step: edit a file, reload the extension and refresh your tab.

## Ideas for later

- Climbing the sides of boxes
- More animals
- Snacks to feed them

## Inspiration

Inspired by [SlugcatInMyWebsite](https://github.com/TristanPinzari/SlugcatInMyWebsite) by TristanPinzari, where Slugcats run, climb and jump around a web page. Pet My Laptop uses its own code and artwork.

## License

[MIT](LICENSE)
