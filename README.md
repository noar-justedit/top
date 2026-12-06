# TOP!

**A single HTML file. No install. No server. No internet required.**

Clock, stopwatch, countdown timer, OBS media countdown and speaker messages for live event production — designed for stage managers, event directors, and broadcast operators.

![TOP!](https://raw.githubusercontent.com/noar-justedit/top/main/screenshot-v2.png)

**Use it now:** [noar-justedit.github.io/top](https://noar-justedit.github.io/top/)

---

## Features

- **Reference clock** — Gorgy Timing-style circular dial with 60-segment second ring, date display
- **Timers** — as many independent countdowns as you need. Each one has its own name, colour, duration, presets and overtime. Live adjustment while running, color-coded progress ring (green → amber → red → blinking)
- **Stopwatches** — as many as you need, each with its own name and colour. Start/pause/reset, digital and Gorgy dial view
- **OBS Media Countdown** — connects to OBS Studio via WebSocket v5 and counts down the media source currently playing (Media Source, VLC playlists, playlist plugins). Auto-detects the on-air source, ignores looping backdrops, source filter with per-scene checkboxes and Audio/Video type switches. Connection settings are remembered and reconnect automatically. Shows "STAND BY" with the current scene name under it — the name alone, sized with the dial and shortened if need be so it never runs under the ring
- **Sound cues** — voice announcements at 5 min, 2 min, 1 min, 30 s, 20 s, then 10 → 1 s countdown, on both Timer and OBS Media Countdown. One SOUND switch and a volume slider in the top bar
- **Messages for the speaker** — type a line (`WRAP UP`, `2 MIN`…), it fills its card on the screen projector, blinking if you want
- **Cards you add and remove** — `+ NEW CARD` adds clocks, timers, stopwatches, messages or the OBS Media Countdown, several at once. The grid finds its own shape (**AUTO**) or takes yours (**CUSTOM**). Drag & drop reordering between any two cards. Everything is remembered between sessions
- **DIAL or NUM, card by card** — a Gorgy-style dial, or plain figures that fill the width of the card
- **Snap layouts** — drag a card to the top of the window and pick a layout, as in Windows: one tall card beside two stacked, two on top of one wide, a quarter–half–quarter split… A card never leaves an empty cell behind: it stretches into it
- **OBS integration** — per-tool Browser Source URLs with transparent background
- **Stream Deck / Bitfocus Companion** — full control via keyboard shortcuts, no plugin needed
- **Screen projector** — puts your grid on another display, stripped of every control; a switch on each card chooses whether it is shown there. It stays in step with the control window
- **Screen stays awake** — TOP! asks the machine not to dim or sleep while it is on screen
- **Fully offline** — all assets embedded, fonts included; Clock / Stopwatch / Timer work with no internet connection. The online version has a Download button for an offline copy
- **Update notice** — when a newer version is published, a line in the footer says so

---

## Usage

1. Download `TOP_vX.Y.Z.html` with the download button at the bottom right of the [online version](https://noar-justedit.github.io/top/), or [`index.html`](https://github.com/noar-justedit/top/blob/main/index.html) from this repository
2. Open it in any modern browser (Chrome, Firefox, Safari, Brave…)
3. That's it.

Or use it directly at [noar-justedit.github.io/top](https://noar-justedit.github.io/top/) — on iPhone/iPad, open it in Safari and tap **Share → Add to Home Screen** for a native-like app. Tapping the controls twice in a row no longer zooms the page; pinch zoom still works.

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Selected timer start / pause |
| `R` | Selected timer reset |
| `Tab` / `Shift`+`Tab` | Select next / previous timer |
| `←` `→` | Navigate Hours / Min / Sec |
| `↑` `↓` or `+` `−` | Increment / decrement active unit |
| `C` | Stopwatch start / pause |
| `X` | Stopwatch reset |
| `F1` | Maximize the clock |
| `F2` | Maximize the first timer |
| `F3` | Maximize the first stopwatch |
| `F4` | Maximize the OBS Media card |
| `Esc` | Close the open dialog, else exit fullscreen, else back to the grid |

Every action maps to a key — which means full **Stream Deck** or **Bitfocus Companion** control out of the box. The full list is in the **(i)** window, bottom right.

Hold the on-screen `+` or `−` button to run the value up or down; it speeds up as you hold.

---

## The Top Bar

On the left, the TOP! name with **the date and time**, always shown. On the right, in the order
you use it: **GRID** (AUTO / CUSTOM), **`+ NEW CARD`**, full screen, screen projector, then the
**SOUND** switch and its volume bar.

**SOUND** turns every voice cue and alarm on or off. The volume bar shows only while the sound
is on; nothing else in the bar moves when it appears or hides.

Hover any control and it says what it does, and for the icons, what state it is in.

## The Footer

The version number on the left. On the right, **Download** (online version only) saves the page
as `TOP_vX.Y.Z.html` to run offline, and **(i)** shows TOP!'s version, the just edit website,
the source code and the keyboard shortcuts.

**Update notice.** At start, TOP! asks GitHub which version is the latest. If it is newer than
the one on screen, a line in the footer says so: **Reload** on the online version, **Download**
(the Releases page) on a downloaded copy. ✕ hides it until the next version. Offline, or if
GitHub does not answer within a few seconds, nothing is shown.

---

## Cards

**The first time**, TOP! opens on an empty grid with the **`+ NEW CARD`** window open: switch on what you need (clock, timer, stopwatch, OBS Media Countdown, message) and the button adds them all at once. A single timer, stopwatch or message first asks for a name and a colour.

The card header holds, left to right: the `☰` grip to move it, its name and status, then **VIEW** (DIAL / NUM), the **screen projector** switch and **close**.

- **Click the name** of a timer, a stopwatch or a message to rename it, recolour it and, for a timer, change its duration
- **VIEW** switches between the Gorgy-style dial and plain figures (NUM). In NUM, the figures fill the width of the card; on a timer they take the room the controls leave. The choice is kept for each card
- **Screen projector** chooses whether this card is shown on the screen projector
- **Close** asks first, in TOP!'s own window
- **⬡ OBS**, at the bottom right of the card, gives its Browser Source URL

A card glows in its colour while it plays: a running timer or stopwatch, a media playing in OBS. `F1` to `F4` still give a card the whole page.

Anything you close comes back from `+ NEW CARD`. TOP! holds 48 cards at most.

### The five kinds of card

**Computer time.** The reference clock, read on the machine, with the date. As a Gorgy-style dial (the seconds light up the ring) or as plain figures.

![Computer time card](screenshots/card-clock.png)

**Timer.** A countdown, as many as you need, each with its name, colour and duration. Presets add or take minutes while it runs, the `+` / `−` steppers set hours, minutes and seconds. The figures change colour as the end comes near, blink over the last seconds and count up in red past zero. Voice cues announce 5 min, 2 min, 1 min, 30 s, 20 s and the last ten seconds.

![Timer card](screenshots/card-timer.png)

**Stopwatch.** Counts up from zero, to the hundredth. Start, pause, reset; as many as you need.

![Stopwatch card](screenshots/card-stopwatch.png)

**OBS Media Countdown.** Connects to OBS and counts down the media that is playing: time left on the dial, media and scene name, elapsed and remaining time, progress bar. Settings and source filter are in its header.

![OBS Media Countdown card](screenshots/card-obs-media.png)

**Message.** A line for the speaker. Type it and press Enter (or **Show**): it fills the card, on several lines if it needs them, and appears on the screen projector. Empty the field and the button becomes **Clear**. **Blink** makes the message blink until you switch it off. As many message cards as you need, each with its name and colour.

![Message card](screenshots/card-message.png)

## Second Screen

**Screen projector** in the top bar opens a second window carrying your grid: the same
cards, in the same places, in the same shape — with everything you press taken away. A card
whose screen projector switch is off is left out, and the others share the room. No card
buttons, no START / PAUSE / RESET, no `+` `−`, no presets, no sound switches, no OBS settings,
no drag handles, no splitters. The card name, its colour, and the figure.

![The screen projector](screenshots/screen-projector.png)

Because the controls no longer take any room, the figures take it: each card measures what it
has left and sizes its display to match. Each card also keeps **the view you chose in the
control window** — digital or Gorgy dial, card by card, followed live if you switch one
mid-show. Change the grid shape, add a card, close one, rename or recolour a timer: the second
screen reports it.

A single card can also be shown alone on another display, big figures, its name, its colour,
from its URL (below).

**How they stay together.** What crosses between the windows is not the digits but the
deadline, read on the machine's own clock — the second window does its own counting and
corrects itself eight times a second, so a late or lost message changes nothing on screen.
Measured agreement: under 10 ms, including on a 4K display.

**Placing the window.** On Chrome and Edge, TOP! can ask the system where your displays are and
open the window straight onto the second one — the browser asks permission the first time.
Safari and Firefox have no such API: the window opens normally, you drag it onto the other
display and double-click it for full screen. The browser reopens it in the same place next time.

A second screen keeps itself awake on its own. If it stops hearing the control window it dims
rather than freeze on a number that is no longer true, and closing the control window closes
its screens with it.

A screen is also a plain URL, so you can bookmark it or reopen it by hand and it will
re-attach on its own:

| What | URL |
|---|---|
| The whole grid | `?screen=1` |
| Clock | `?tool=clock&screen=1` |
| Timer | `?tool=timer&screen=1&cid=…` |
| Stopwatch | `?tool=chrono&screen=1&cid=…` |
| OBS Media Countdown | `?tool=media&screen=1` |

> This works between windows of the same browser on the same machine. It does not reach
> an OBS Browser Source, which is a separate browser — those stay independent instances.

---

## Multiple Timers and Stopwatches

Give a timer a name, a colour and a starting duration — a new card appears with its own countdown. Stopwatches work the same way.

Timers and stopwatches are completely independent: starting, pausing, adjusting or resetting one never affects another. Each timer card has its own presets and its own overtime.

New timers are added to the same grid as the other cards, side by side. **Drag a card by its title onto another to swap them** — the order is remembered.

**The colour identifies the timer** — it outlines the card and marks the pip and the name, and it stays on whether the timer is selected or not. The countdown itself keeps the green → amber → red state code, so how urgent a timer is reads the same way on all of them.

**Keyboard shortcuts follow the selected timer.** Click a card to select it: it shows a `FOCUS` badge, and `Space`, `R` and the arrow keys act on it. `Tab` cycles through the timers. With a single timer, nothing changes — it is selected by default.

**Click the name** of a timer or a stopwatch card to rename and recolour it — and, for a timer, to change its duration. Names, colours, durations and views are remembered between sessions.

> With SOUND on, every running timer speaks. Several timers announcing at once talk over each other.

## Keeping the screen awake

TOP! always asks the operating system not to dim or put the display to sleep while it is on screen. There is no button.

It uses the browser's own Screen Wake Lock — no permission dialog, no extension. The lock is released whenever the tab goes to the background and taken again when you come back to it. Chrome, Edge, Brave, Firefox and Safari 16.4 and later (iPad and iPhone included) support it; an older browser simply lets the screen sleep.

> It keeps the *screen* awake, not the machine: closing a laptop lid still puts it to sleep, and a screensaver imposed by a company policy still wins.

---

## Layout

**GRID** in the top bar has two modes:

- **AUTO** (default) picks the number of columns and rows for your screen and the number of cards, and changes it as cards come and go
- **CUSTOM** shows a small board of the shape, with `+` / `−` for columns and rows. Adding more cards than the shape holds adds a row

**Portrait and landscape each keep their own custom shape.** Rotate a tablet and the layout you set for that way round comes back.

The rows share the height of the screen, so the whole surface fits without scrolling — `3 × 2` gives each row half the space under the top bar, `2 × 1` gives full-height cards. Fewer rows means taller cards.

**No empty cells.** When there are fewer cards than cells, a card stretches into the empty cells next to it: three cards in a `2 × 2` and the card above the empty corner runs the full height. When a whole column is empty, the last card widens into it.

### Snap layouts

Grab a card by its `☰` grip and bring it **up to the top of the window**: a bar of layouts slides down, as in Windows. Drop the card on a zone — the layout is applied, that card takes the zone, and the other cards fill the rest in their current order.

The layouts are built for the number of cards on screen, so no zone is ever empty: with three cards you get three side by side, one tall beside two stacked (either side), two on top of one wide, one wide above two, a quarter–half–quarter split, three stacked. Only layouts that leave every card a usable size on your screen are offered — more on a large display, none on a phone.

The layout is remembered, per orientation, and the second screen follows it. Picking a layout switches GRID to CUSTOM. Adding a card returns to the plain grid, closing it brings the layout back, and changing the shape with `+` / `−` returns to the plain grid. The splitters still resize the tracks; they simply stop at a card that covers two cells.

### Limits

A row never gets shorter than the tightest card needs. Past that point the page scrolls rather than cutting a card in half, which is what happens on a phone with four cards stacked.

**Resize the tracks** by dragging the space between two columns or two rows: one grows, its neighbour shrinks, and the rows keep sharing the screen height. **Double-click** a splitter to even that axis out. Proportions are kept per grid shape, so your `3 × 2` and your `2 × 2` layouts each keep their own.

A card too short for its content **shrinks what is inside** rather than hiding it — smaller digits, tighter controls. In the smallest rows the timer presets step aside and the OBS dial gives way to its text readouts. Solo and full-screen views always show a card at full size.

- **Drag** any card by the `☰` grip at the left of its title and drop it on another to swap the two — a timer can swap with the clock, the stopwatch or the OBS Media card
- **Drag** it to the top of the window instead to pick a snap layout
- **Drag** the space between two columns or two rows to resize them; **double-click** it to even that axis out
- **`F1` to `F4`** show a single card full-page; press `Esc` to return to the grid — the clock and the round dials are sized on the room actually left on screen, so nothing is ever cut off, portrait or landscape
- **Close** removes a card from the grid, after a confirmation
- **Screen projector** sends the grid to another display, in step with this window

All of this is saved in the browser and restored on next load.

---

## OBS Integration

### Browser Sources

Each tool can run as a standalone transparent Browser Source in OBS Studio. Click the **⬡ OBS** button on any card to copy its URL.

| Tool | URL |
|---|---|
| Clock | `?tool=clock&obs=1` |
| Timer — digital | `?tool=timer&obs=1` |
| Timer — Gorgy dial | `?tool=timer&obs=1&dial=1` |
| Stopwatch — digital | `?tool=chrono&obs=1` |
| Stopwatch — Gorgy dial | `?tool=chrono&obs=1&dial=1` |
| Extra timer — digital | `?tool=xtimer&obs=1&name=…&color=…&dur=…` |
| Extra timer — Gorgy dial | `?tool=xtimer&obs=1&dial=1&name=…&color=…&dur=…` |
| OBS Media Countdown — dial only | `?tool=media&obs=1` |
| OBS Media Countdown — full card | `?tool=media` |

**In OBS:** right-click the Browser Source → **Interact** to control via mouse. Controls auto-hide after 4 seconds of inactivity.

Each extra timer has its own **⬡ OBS** button that builds the right URL for you — the name, colour and duration travel in the URL, because a Browser Source is a separate browser and cannot read this window's saved timers.

> Each Browser Source is an independent instance of TOP!. A timer started in your control
> window does not drive the timer shown in an OBS Browser Source — control each one where
> it runs. For a display you drive from the control window, use **Second screen** instead:
> it is a browser window, not an OBS source, and it stays in step.

### OBS Media Countdown setup

1. In OBS: **Tools → WebSocket Server Settings** → enable the WebSocket server, note the port (default 4455) and password
2. In TOP!: click the wifi icon (red = disconnected) on the OBS Media Countdown card → enter host / port / password → **Connect**
3. Turn on **Remember** to save the settings so TOP! reconnects on its own next time — recommended for a Browser Source that has to come back up by itself after an OBS restart
4. **Auto mode** picks the media source currently playing in the program scene. Or select a specific source from the dropdown
5. Click **☰ SOURCE FILTER** to choose exactly which sources Auto mode should consider, grouped by scene. Unchecked sources are always ignored. Use the **AUDIO** / **VIDEO** switches to narrow by file type, **Select All** / **Deselect All** for bulk changes, and `Shift+Click` a source to select it alone

> **Remember stores the OBS password in clear text** in the browser's local storage. It never leaves the machine, but any script running on the same origin can read it. Leave the switch off on a shared computer.

### Reaching an OBS on another machine

Browsers only allow an insecure `ws://` connection from an HTTPS page when the target is local. So on [noar-justedit.github.io/top](https://noar-justedit.github.io/top/) (served over HTTPS), the OBS Media Countdown can only reach an OBS running **on the same machine**.

To control an OBS on another machine, open `index.html` locally (`file://`) or serve it over plain `http://`. TOP! detects the case and tells you instead of failing silently.

---

## Timer Presets

Quick-adjust buttons add or subtract time from the running timer:

`+1 MIN` `+5 MINS` `+10 MINS` `+15 MINS` `+20 MINS`
`−1 MIN` `−5 MINS` `−10 MINS` `−15 MINS` `−20 MINS`

---

## Overtime

When the timer reaches zero, it continues counting up in red (`+MM:SS`) with a blinking **OVERTIME** badge. Sound cues stop at zero.

---

## Development

TOP! is one file, `index.html`: there is nothing to build or compile, and the same file runs on macOS, Windows and Linux in any modern browser.

The test suites (Playwright + Chromium) live in `tests/`:

```bash
npm install        # once
npm test           # the five suites, ~230 checks
npm run hero       # regenerates screenshot-v2.png
npm run shots      # regenerates the pictures in screenshots/
```

The version number lives in `index.html` (`APP_VERSION`), `package.json`, `package-lock.json` and `version.json`. `version.json` is what the update notice reads on GitHub: it is published last, once the GitHub Release of that version is out.

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md)

---

## License

GPL-3.0 — see [LICENSE](LICENSE)

The figures use [IBM Plex Mono](https://github.com/IBM/plex), © IBM Corp., embedded under the SIL Open Font License 1.1 (its text is at the end of `index.html`).

© 2025-2026 [JustEdit](https://www.just-edit.fr)
