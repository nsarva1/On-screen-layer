# LG C6 interactive TV

An in-store TV attract loop with a scan-to-control phone remote. Built as a prototype using the LG C6 77" OLED as the example.

## What it does
- **Attract mode:** full-screen content. A QR call to action and a compact price panel come and go, swapping corners each cycle to protect the OLED panel.
- **Scan to control:** the customer's phone becomes the remote. Change content, volume, and size. The picture on the TV resizes to the true size of the chosen screen. Prices, offers and the range comparison stay on the phone, so the TV shows only content.
- **One customer at a time:** control frees up after 90 seconds without a tap.
- **Staff panel:** press `A` for sessions, sizes viewed, content chosen and colleague requests.

## Files
| File | What it is |
|---|---|
| `index.html` | The app (TV screen and phone remote in one page) |
| `config.js` | **Edit this.** Prices, sizes, offers, features, content list, timings |
| `media/` | Video clips, one per content channel (720p, 10–16 seconds) |
| `vendor/qrcode.js` | QR code generator (qrcode-generator 1.4.4, MIT) |

## Making changes
- **Prices or offers:** open `config.js` on GitHub, click the pencil, edit, then "Commit changes". The live site updates in about a minute; refresh the TV page.
- **Swap a video:** upload a new MP4 into `media/` with the same name (`nature.mp4`, `cinema.mp4`, `sport.mp4`, `colour.mp4`).
- **Add a channel:** add an entry to `categories` in `config.js` and a matching `media/<id>.mp4`.
- **Bigger edits:** press `.` on the repo page to open the browser editor.

## Using it in store
- Open the GitHub Pages address on the TV's browser, full screen (`F`). Click once to allow sound.
- True-size scaling assumes a 77" screen. For a different fixture, add `?fixture=65` to the address.
- Multiple screens: add `?screen=store123-bay4` to give each TV its own ID.
- Press `R` to open an on-screen remote for demos without a phone.

## Prototype notes
- Prices, offers and most energy classes in `config.js` are **sample data**.
- Phone-to-TV messages use a free public relay (HiveMQ, with test.mosquitto.org as backup). That's fine for testing, but not for a rollout: anyone who knows a screen's ID could send it commands.
- Demo footage is supplier content used for internal prototyping only.
