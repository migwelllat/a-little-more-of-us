# A Little More of Us ♡

A mobile-first, single-page romantic website made with plain HTML, CSS, and vanilla JavaScript.

## What's included

- Five sections: Home, The Photos, Our Memories, Notes for You, and Little Things.
- Photo categories for Baby, the two of you, and photobooth pictures.
- Tap-to-enlarge photo viewer.
- An unfold-in-place personal letter.
- Three editable Open When notes.
- The playful `Handshake.exe` interaction based on your Angkas handshake ritual.
- A small random-reminder interaction and a hidden sunflower Easter egg.
- One persistent music player for **“Nothing” by Bruno Major**. It does not autoplay.
- Responsive desktop and mobile navigation.

## Run it locally

The simplest option is to open `index.html` in a modern browser. For a more realistic local-server preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
a-little-more-of-us/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── audio/
    │   └── bruno-major-nothing.mp3
    └── images/
        ├── baby/
        │   ├── baby-bedroom-photo.webp
        │   ├── baby-night-out.jpeg
        │   ├── baby-sleepy-selfie.jpeg
        │   └── baby-striped-top.webp
        └── us/
            ├── us-couple-portrait.webp
            ├── us-photobooth-collage.jpeg
            └── us-photobooth-strip.jpeg
```

The image and audio files in `assets/` are copies of the uploads. The original uploads were not edited or overwritten. Filenames were changed only to make the project easier to maintain.

## Edit the personal content

Open `js/script.js` to edit:

- The three Open When messages in `openWhenNotes`.
- The random reminders in `littleReminders`.

Open `index.html` to edit:

- The main letter in the `letter-full` section.
- Photo captions (`data-caption`) and the small on-page photo labels.
- Memory descriptions and section text.

To add another photo, place it in the appropriate folder under `assets/images/`, then add a `.photo-card` button in the `#photoGrid` section of `index.html`. Use one of these categories: `baby`, `us`, or `photobooth`.

## Change the design

The color palette and layout values are CSS variables near the top of `css/style.css`. The website uses a soft powder-blue, white, and cream palette with restrained sunflower-gold details.

## Publish with GitHub Pages

1. Create a GitHub repository for the project.
2. Upload the contents of this folder to the repository's root (so `index.html` is at the root).
3. In the repository, open **Settings → Pages**.
4. Under the build/deployment source, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish and open the URL shown in the Pages settings.

All local asset paths are relative, so they work when deployed as a project site under a GitHub Pages URL.

## Notes

- Music playback starts only after Baby taps Play. Browsers commonly block autoplay, and this site does not attempt it.
- The MP3 is included locally in `assets/audio/`. Make sure you have the rights or permission needed to host the recording on the chosen hosting service.
- GitHub Pages sites are accessible to anyone who has the URL; this project does not include password protection.
- No dates have been invented for the memories. Add real dates and extra moments when you are ready.
- Google Fonts are used when an internet connection is available. System font fallbacks are included so the site remains readable if those fonts cannot load.
