# BLOOM

**An interactive floral studio. Pick a bouquet by what you want to say, or build one stem by stem.**

[**Open BLOOM**](https://danyvhz.github.io/BLOOM/) · [**Go straight to the atelier**](https://danyvhz.github.io/BLOOM/#atelier) · [Leer en español](README.es.md)

[![BLOOM landing page with burgundy calla lilies, ivory flowers and a satin bow](docs/portada.jpg)](https://danyvhz.github.io/BLOOM/)

How do you choose flowers when all you know is what you want to tell someone? BLOOM offers two paths. Start from an occasion and find a bouquet in the collection, or enter the atelier and place the flowers by hand. Both end with a personal card you can save. The interface is in Spanish.

## What you can do

- **Follow the ribbon.** A satin ribbon leads from the landing screen to a close look at each species. Scroll, use the controls or press the arrow keys.
- **Browse the collection.** Twelve bouquets as a carousel or a full catalogue, sorted by occasion, each in two sizes.
- **Start from a palette.** Five recipes show which stems work together. Choosing one loads the same species and quantities in the editor.
- **Build your own.** Fifteen varieties, up to fifteen stems, three papers and three ribbons. Move any flower, undo a change or save the bouquet as a PNG.
- **Send a card.** Your message is drawn in the browser next to the chosen bouquet and downloads as a 1080 × 1350 PNG.

![Colour palette with larkspur, sweet peas and eucalyptus](docs/paletas.jpg)

![Atelier with the stem picker, live preview and quantity controls](docs/atelier.jpg)

## How it's built

HTML, CSS and JavaScript. No framework, no libraries and no build step.

| Area | Approach |
| --- | --- |
| Bouquet editor | Canvas 2D sorts the stems by position, reuses cut-outs with their shadow and draws paper and ribbon in layers |
| Motion | The ribbon and flowers depend on scroll position, so going back rebuilds the composition |
| Accessibility | Buttons for every gesture, keyboard control in the editor, visible focus, native dialogs and a reduced-motion setting |
| Storage | The last bouquet, the basket and the motion setting stay in the browser |

**Known gaps.** Tested in automated Chromium, with mobile emulation from 320 px. Physical phones, Safari, Firefox and low-end devices are still to be checked. The [test walkthrough](docs/PRUEBAS.md) is in Spanish.

## Run it locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. A local server is needed so the canvas can read the images and create the PNG files.

## Scope and credits

BLOOM is a fictional studio in Madrid. The order is simulated, prices are illustrative and nothing is charged or shipped.

Designed and built by [Daniel Navarro](https://github.com/DanyVhz) with AI-assisted development. The artwork combines AI-generated images based on project references with Unsplash photographs, all listed in the [image credits](assets/creditos.txt). Instrument Sans and Instrument Serif are included with their licences ([Sans](fonts/sans.txt), [Serif](fonts/serif.txt)).
