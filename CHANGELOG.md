# Changelog

## v2.10.0 · 2026-12

### New: a cleaner start

- **A first launch opens on an empty grid** with the NEW CARD window already open: you pick what you need. A returning user keeps the cards they had
- **NEW CARD adds several cards at once.** Each kind has a switch; the button says how many cards it will add. A single timer or stopwatch still asks for its name and colour first
- **Closing a card asks in TOP!'s own window**, in TOP!'s colours, instead of the browser's dialog

### New: the grid, AUTO or CUSTOM

- **AUTO** (default) picks the shape for the screen and the number of cards, and changes it as cards come and go
- **CUSTOM** opens a small board showing the shape, with `+` / `−` for columns and rows. A snap layout dropped from the top of the window also switches to CUSTOM
- The splitters between cards resize them again, in both modes

### Changed: the top bar

- The tagline is gone. **The date and time are always shown** next to the TOP! name
- **One SOUND switch** for every voice cue and alarm. The volume bar shows only while the sound is on, and nothing else in the bar moves when it appears or hides
- **The screen stays awake all the time**: the STAY AWAKE button is gone
- The just edit logo is smaller

### Changed: the cards

- **Click a card's name to edit it** (name, colour, duration). The EDIT button is gone
- **VIEW: DIAL / NUM** on every card, including the computer clock and the OBS Media Countdown, and remembered for each card
- **In NUM, the figures fill the width of the card**, the clock included. On a timer they take all the room the controls leave, and they only grow as the card grows taller: no more jumps while resizing
- **A screen projector switch on each card** chooses whether that card appears on the screen projector. The maximize and per-card screen buttons are gone (F1 to F4 still maximize a card)
- The per-card sound switches are gone (see SOUND above)
- **The OBS button moves to the bottom right corner** of the card, with larger, readable links
- **The card glows only while it plays**: a running timer or stopwatch, or a media playing in OBS
- **START, PAUSE, RESET and NEW CARD** take the look of the other just edit apps: tinted, with a slow breathing glow. They are the same size on every card and no longer stretch across it
- On a timer, the `+` presets sit above the `+` / `−` steppers and the `−` presets below them
- **Figures in IBM Plex Mono**, embedded in the file, so they look the same on every machine, offline included

### New: the footer

- The version number, bottom left
- **(i)**, bottom right: TOP!'s name and version, the just edit website, the source code, and the keyboard shortcuts
- **Download**: saves this page as `TOP_vX.Y.Z.html`, to run TOP! offline. Shown on the online version only
- **Update notice**: when a newer version is published, a line in the footer says so, with Reload on the online version and Download elsewhere. ✕ hides it until the next version. TOP! asks GitHub once, at start; offline, nothing happens

### Fixed

- A large figure could cover the card name and its buttons, so a click on the name did nothing
- A single-card OBS source page opened in the same browser no longer rewrites the saved layout of the control window

---

## v2.9.0 — 2026-10

### New — Snap layouts, as in Windows

- **Drag a card by its `☰` grip up to the top of the window** and a bar of layouts slides down. Drop the card on a zone: the layout is applied, the card takes that zone, and the other cards fill the rest in their current order
- **The layouts are built for the number of cards on screen**, so no zone is ever left empty: with three cards, three side by side, one tall beside two stacked (either side), two on top of one wide, one wide above two, a quarter–half–quarter split, three stacked. It works the same way with five, six, eight cards
- A layout is only offered if every card keeps a usable size on the screen in front of you — none on a phone, more on a large display
- The bar opens only at the top edge, never under the pointer the moment a card is grabbed, so a quick drop cannot apply a layout by accident. Dropping a card on another card still swaps the two
- The layout is remembered, per orientation. Adding a card returns to the plain grid; closing it brings the layout back. Typing a shape in **GRID** returns to the plain grid
- The second screen follows the layout, column widths included

### New — No more empty cells

- **A card stretches into the empty cells next to it.** Three cards in a 2 × 2 no longer leave a blank corner: the card above the empty cell runs the full height. When a whole column is empty, the last card widens into it
- The splitters stop at a card that covers two cells, instead of running through the middle of it

### Fixed

- **The grid shape was lost on reload** on any machine that had never been rotated: TOP! came back as 2 × 2 every time. A shape saved in one orientation is now enough

---

## v2.8.0 — 2026-09

### New — Screen projector: the whole grid on a second display

- **A screen projector button in the top bar** opens a second window carrying the whole grid — the same cards, in the same places, in the same shape — with every control taken away: no card buttons, no START / PAUSE / RESET, no `+` `−`, no presets, no sound switches, no OBS settings, no drag handles, no splitters
- **The figures take the room the controls left.** Each card measures what it has and sizes its display to match, so a timer fills its cell and a stopwatch with hundredths still fits
- **Each card keeps the view chosen in the control window** — digital or Gorgy dial, card by card, followed live if you switch one mid-show
- The grid follows: change the shape, add a card, close one, rename or recolour a timer, and the second screen reports it

### New — Send a single card to a second screen

- **A screen button on every card** opens that card alone on another display: big figures, its name, its colour, no controls. Timer, stopwatch, clock and the OBS Media Countdown all work
- Both modes can run at once, on two different displays
- **The two windows agree to the millisecond.** What travels is not the digits but the *deadline*, read on the machine's clock: the second window does its own counting and corrects itself eight times a second. Measured agreement: under 10 ms, including on a 4K display
- **Placed on the other display in one click** on Chrome and Edge, which can ask the system where the screens are — the browser asks permission the first time. Safari and Firefox have no such API: the window opens normally, you drag it across and double-click for full screen, and the browser reopens it there next time
- A second screen keeps itself awake, **dims when it stops hearing** the control window rather than freeze on a number that is no longer true, and closes when the control window does
- It is also a plain URL (`?screen=1`, or `?tool=timer&screen=1&cid=…`), so it can be bookmarked or reopened by hand and will re-attach on its own

> This works between windows of the same browser on the same machine. It does not reach an OBS Browser Source, which is a separate browser — those remain independent instances.

### Changed — The top bar

- Reordered in the order it gets used: **GRID**, **`+ NEW CARD`**, then full screen, screen projector, stay awake and keyboard shortcuts as icons, then the master volume
- `AWAKE` became **Stay awake** and wears a cup, the sign every "keep this machine awake" tool uses
- **Every control now says what it does on hover**, in a proper tooltip instead of the browser's slow grey box — the card buttons, the view switch, the OBS URL button, and the top-bar icons, which report their state as well: whether the screen keeping was actually granted, whether a projector window is open, why `+ NEW CARD` is refusing

### Fixed

- **The OBS Media Countdown Browser Source showed its text panels.** `?tool=media&obs=1` is meant to be the dial alone, but the "no media playing / scene / elapsed / remaining" block was still drawn underneath it. A rule carrying an id was overriding the one that hides it

---

## v2.7.0 — 2026-09

### New — Keep the screen awake
- **`☀ AWAKE` in the top bar.** While it is lit, the machine will not dim or sleep as long as TOP! is on screen — no more black display in the middle of a show because nobody touched the tablet for ten minutes. On by default, and the choice is remembered
- It is the browser's own Screen Wake Lock, so it needs no permission dialog and no extension. The lock is dropped automatically whenever the tab goes to the background and taken again on return
- Supported by Chrome, Edge, Brave, Firefox and Safari 16.4 and later (iPadOS/iOS included). On an older browser the button is greyed out and says so
- **What it does not do:** it keeps the *screen* awake, not the machine. A closed laptop lid still sleeps, and a screensaver forced by an IT policy still wins

### Fixed — Maximized cards fill the screen
- **The clock is never cut off any more.** In the maximized view the dial was sized on the width of the card, so on a 16:10 laptop or an iPad in landscape the bottom of the dial ran off the screen and the page scrolled. It is now sized on the room actually left on screen and stays whole in both orientations, from a 390 px phone to a 1920 px display
- The dial also **centres itself** in the leftover height: on a portrait screen, where the width limits the circle, the card no longer stops mid-page
- **Same for the round dials of the OBS Media Countdown, the timers and the stopwatches.** They stayed at their grid size — a 300 px dial on a 900 px screen, half the page empty. They now take the height the card leaves them (480 px instead of 300 px on a 1440 × 900 display), the digital views keep their own layout unchanged

### Fixed — Extra-timer Browser Sources were blank
- **An `?tool=xtimer&obs=1…` Browser Source showed nothing at all in 2.6.2.** The anti-flicker veil added in that version was lifted at the end of the boot sequence, which the extra-timer path returns from early — so the page stayed hidden for good. The veil is now lifted whatever route the boot takes

### Changed — OBS Media Countdown
- **The dial shows the scene name on its own**, without the `Scene:` label — the name is what you read at a glance from across the room
- The line is **sized with the dial and clipped to the width of the circle at that height**, so a long scene name can never run under the ring: it is shortened with an ellipsis instead

---

## v2.6.2 — 2026-08

### Fixed
- **No more resize flicker at launch.** The clock dial painted at its CSS size and then shrank into place, a visible jump on every load. The page now waits the two frames it takes to measure and size everything, then appears already laid out. A safety timer lifts the veil whatever happens, so a script error can never leave a blank page
- **The top bar no longer pushes the page sideways on a phone.** It wraps instead, and the subtitle, the logo and the button padding step back as the screen narrows
- **A row never gets shorter than the tightest card needs** (232 px). Below that the page scrolls instead of cutting a card in half — on a phone, some scrolling is unavoidable and is better than a hidden START button

### New — One grid per orientation
- **Portrait and landscape each remember their own grid shape.** Rotate a tablet and the layout you set for that way round comes back, with the `GRID` field showing the right numbers. Before, portrait silently forced a single column and the field kept displaying the landscape shape
- The first time an orientation is used, its shape is derived: portrait fits as many columns as stay readable — two on a tablet held upright, one on a phone — and stacks the rest; landscape mirrors the portrait shape
- **A shape always grows to hold every card.** Rotating into an orientation whose saved shape is too small no longer leaves cards spilling into rows nobody asked for
- Splitters work in portrait too

Measured with 4 cards: iPad landscape 2 × 2 and portrait 2 × 2, both filling the screen with nothing cut; iPhone portrait 1 × 4 and landscape 2 × 2, both scrolling with every card intact.

---

## v2.6.1 — 2026-08

- **`✎ EDIT` on stopwatch cards**, as on timers: rename and recolour a stopwatch after it has been created. The dialog drops the duration field, which a stopwatch has no use for

---

## v2.6.0 — 2026-08

**Cards you add and remove.**

### New — NEW CARD
- **`+ NEW CARD` in the top bar.** Pick what to add — Timer, Stopwatch, or OBS Media Countdown — one at a time. Timers and stopwatches then ask for a name and a colour
- **The Clock is offered only when there is none on the grid.** One is all anyone needs, but closing it by accident should not be a dead end
- The OBS Media Countdown stays single for now: a second one would need its own WebSocket connection and its own source filter, which is a job of its own

### New — Every card can be closed
- **A close button on every card**, with a confirmation naming the card. What you close comes back from `+ NEW CARD`
- Closing the Clock or the OBS card only detaches it: its wiring — and the OBS WebSocket — is kept, so putting it back is instant and it picks up where it was

### New — Multiple stopwatches
- Stopwatches work like timers now: **as many as you need**, each with its own name and colour, each counting independently. `C` and `X` drive the first one

### Changed
- **SOLO is now MAXIMIZE**, with a Lucide icon that turns into a minimize icon while a card is maximized. `F1`–`F4` maximize the first card of each kind
- **Close and maximize are Lucide icons** rather than text buttons, which gives the header room to breathe
- **The HIDE buttons are gone.** With fixed row heights they masked a card's content without freeing its cell, so they earned nothing — close the card instead
- **The `+ NEW` button on the Timer card is gone**, replaced by `+ NEW CARD` in the top bar
- TOP! opens on a 2 × 2 grid with Clock, Timer, Stopwatch and OBS Media Countdown. Since the grid holds exactly `columns × rows` cards, adding a fifth means enlarging the grid first

- **The keyboard reminder is gone from the Timer card.** Shortcuts live in the `⌨ SHORTCUTS` dialog and nowhere else, so a card shows its countdown and its controls, nothing else. The dialog picked up what the card used to say: that shortcuts follow the selected timer, that a timer past zero counts up in red with a `+`, and that holding `+` / `−` runs the value

### Under the hood
- One saved list (`topCards`) now describes the whole layout — kind, order, names, colours, durations — replacing the separate timer list and card order. A v2.5 layout is migrated on first load
- Maximize no longer keys off fixed element ids: one card carries `.solo-on` and the body carries `tool-<type>`, so cards created at runtime behave exactly like the built-in ones

---

## v2.5.0 — 2026-08

**Usable on a tablet, and no more cards cut in half.**

### Fixed — Touch
- **Double-tapping no longer zooms the page.** On iPad, tapping the timer's `+` / `−` buttons twice in a row triggered iOS's double-tap-to-zoom instead of stepping the value — in Safari and in Brave alike, since every iOS browser runs on WebKit. `touch-action: manipulation` removes that gesture on the controls while leaving pinch zoom and scrolling untouched, and it also drops the 300 ms delay browsers add before firing a tap
- The viewport tag no longer claims `user-scalable=no`: iOS has ignored it since iOS 10, and it only blocked zoom for people who need it on other platforms
- Long-pressing a button no longer raises the iOS text-selection callout

### New — Press and hold
- **Holding `+` or `−` runs the value**, slowly at first then faster. Far fewer taps on a tablet, and handy with a mouse too. A single click still steps once, and keyboard activation is unchanged

### Fixed — Cards cut off
- **A card too short for its content now shrinks its content instead of hiding it.** Since v2.3.0 the rows share the screen height, which meant that on an iPad in landscape, or on a MacBook at `2 × 2`, the Timer's **START and RESET sat below the fold inside the card** and the OBS Media card lost its dial and readouts
- Cards are measured and compacted in three steps: smaller digits, tighter steppers and presets, no keyboard reminder, and an OBS dial tied to the height available. Below roughly 285 px of row height the presets step aside — holding `+` / `−` covers the same ground — and the OBS dial gives way to its text readouts
- The OBS connection panel, which is only open while OBS is disconnected and eats about 105 px, now floats over a short card instead of pushing everything else out of view
- Solo and OBS views are untouched: there the cards have the whole page

Measured before and after on iPad (landscape), 1920 × 1080, 1512 × 945, 1440 × 900 and 1280 × 800: every control is now reachable without scrolling inside a card at `2 × 2` and `3 × 3`.

---

## v2.4.0 — 2026-08

**Resizable tracks are back, one splitter per boundary.**

### New — Grid
- **Every boundary between two columns and between two rows carries a splitter.** Drag it to make one track wider or taller at its neighbour's expense; **double-click** to even that axis out again. A `3 × 2` grid gives two vertical splitters and one horizontal one, instead of the single centre divider of v2.1
- **The rows still share the screen height** while you resize: making one row taller makes the other shorter, and the grid keeps fitting the screen exactly
- **Proportions are remembered per grid shape.** Your `3 × 2` layout and your `2 × 2` layout each keep their own column widths and row heights, so switching back and forth does not lose either
- A track never shrinks below 150 px
- The keyboard help lists the two layout gestures

### Fixed
- **TOP! no longer breaks when the browser blocks site data.** In a strict private window, or with cookies blocked, the first `localStorage` read threw and the page came up blank. Storage access is now guarded: preferences simply are not remembered
- **Grid shapes that could not be reached.** Going from `4 × 1` to `1 × 4` had to pass through an invalid `1 × 1`, which was refused and overwritten on the spot. Columns and rows are now judged as a pair: an invalid value is kept on screen in red, the layout stays put, and it applies as soon as the pair is valid again
- Column and row splitters overlapped where they cross, making a 16 px band of every column splitter grab the wrong axis. Columns now win that square
- The Clock card overflowed by a few pixels and showed a stray scrollbar: the dial sizing ignored its own vertical margins

---

## v2.3.1 — 2026-08

### New
- **Grip handle.** Every card title now starts with a `☰` icon, and that icon is what moves the card. The title itself is no longer draggable, so selecting a timer by clicking its header no longer risks starting a drag
- **The grid can't be overfilled.** `+ NEW` refuses to add a timer when the grid has no free cell — a `3 × 2` grid holds six cards — and says so instead of pushing a card off screen. The button greys out when the grid is full
- Likewise, **a grid shape too small for the cards already on screen is refused** and the field reverts, with the same explanation
- **The first timer is a timer like any other**: it can be renamed, recoloured, re-timed with `✎ EDIT` and removed with `✕`, and it carries its own `+ NEW` button. Every timer card now has all three
- **TOP! always keeps one timer.** Removing the last one is refused

### Under the hood
- New cards are cloned from a pristine copy of the Timer card taken at startup, so the first timer can be deleted without breaking the "+ NEW" button
- The id `timerCard` is now a role rather than a fixed card: delete the card holding it and it is handed to another timer, so `F2` and the `?tool=timer` Browser Source keep working
- Every timer, including the first, is saved to the timer list — name, colour, duration, sound switch and view

---

## v2.3.0 — 2026-08

**One grid, the shape you want.**

### New — Grid layout
- **`GRID` control in the top bar**: type the number of columns and rows, e.g. `3 × 2`. The layout applies immediately and is remembered
- **The rows share the screen height.** `3 × 2` means each row is half of the space under the top bar, so the whole surface fits the screen with no scrolling. Fewer rows means taller cards
- **One single grid for every card.** Timers created with `+ NEW` are placed in the same grid as the Clock, Timer, Stopwatch and OBS Media cards instead of a separate area below
- **Drag & drop works between any two cards.** A timer can now swap places with the clock, the stopwatch or the OBS Media card — one rule for all of them. The order is remembered
- The grid now uses the **full width of the window** instead of being capped at 1180 px
- A card whose content needs more room than its row **scrolls inside itself**, so nothing is ever clipped and the grid never grows past the screen

### Removed
- The draggable column and row dividers, replaced by the `GRID` control. Any layout saved with them is ignored — set your columns and rows once and it is remembered
- The manual resize handle on the Clock card, which conflicted with rows of a fixed height

### Fixed
- Timer cards restored from a previous session had their **HIDE, SOLO and ⬡ OBS buttons bound twice**, so a click toggled the state on and straight back off and nothing appeared to happen
- A timer card created after the page had loaded could end up with **no listeners at all** on those same buttons, and could not be used as a drag & drop target

---

## v2.2.0 — 2026-08

**Multiple independent timers.**

### New — Timers
- **`+ NEW` button** on the Timer card. Give the timer a name, a colour and a starting duration, and a new card appears with its own countdown
- **Timers are fully independent** — each one has its own duration, its own start / pause / reset, its own presets, its own sound switch and its own overtime. Starting one never touches another
- **Colour as identity.** The chosen colour outlines the card and marks its pip and its name, and stays on whether the timer is selected or not. The countdown itself keeps the green → amber → red state code, so urgency reads the same way on every timer whatever colour you picked
- **Selected timer.** Click a card to select it — it lights up with a glow in its own colour and shows an `ARMED` badge. `Space`, `R` and the arrow keys act on the selected timer, so a Stream Deck can drive any of them. `Tab` / `Shift+Tab` cycles through timers
- **`✎ EDIT`** to rename, recolour or re-time a timer; **`✕`** to remove it
- Extra timers get their own **HIDE**, **SOLO** and **⬡ OBS** buttons, exactly like the built-in cards
- Extra timers are **remembered between sessions** — name, colour, duration, sound switch and dial/digital view
- New timers are added **side by side** in their own auto-filling grid below the main 2 × 2 grid, so the drag & drop and the column/row resizers of the main grid are unchanged
- **Timer cards can be reordered** by dragging one by its title onto another to swap them, exactly like the main grid. The order is remembered
- Voice cues are **off by default** on a new timer: with several timers running, they would otherwise talk over each other

### New — OBS
- Dedicated Browser Source URLs for every extra timer (`?tool=xtimer&obs=1&…`), carrying the name, colour and duration in the URL — a Browser Source is a separate browser and cannot read this window's saved timers

### Changed
- `Space` and `R` now act on the **selected** timer rather than always the built-in one. With a single timer nothing changes: it is selected by default
- The keyboard help and the on-card hint were updated accordingly

### Under the hood
- The Timer is no longer a singleton: a `bindTimer()` factory attaches an independent instance to a card, and a new card is a clone of the original Timer card, so there is no second copy of the markup to keep in sync

---

## v2.1.1 — 2026-08

**Maintenance release: connection settings that stick, and honest error messages.**

### Fixed — OBS WebSocket
- **Connection settings are now remembered.** Host and port are always saved; the password is saved only when the new **Remember** switch is on. TOP! **reconnects automatically** on load, so an OBS Browser Source (`?tool=media`) comes back online on its own after a restart — no more retyping the password before every show
- No more endless retry loop when authentication cannot succeed: a missing password now reports **Password required** and a rejected one reports **Wrong password** (OBS close code 4009), both stopping cleanly instead of retrying every 3 s forever. A genuine network drop still retries as before
- **Clear message when HTTPS blocks a remote OBS.** A page served over HTTPS may only open a `ws://` connection to a local address; any other host is blocked by the browser. TOP! now detects this before connecting and explains it, instead of reporting a misleading "Invalid address"
- New error line under the connection settings for all of the above
- OBS scene and source names are HTML-escaped before being displayed in the Source Filter
- Media polling and scene-visibility refresh are now self-scheduling loops instead of fixed intervals, so passes can no longer overlap and stack up requests against OBS on large scene collections

### Fixed — UI
- `Esc` now closes the **Shortcuts** and **Source Filter** modals (the handler was unreachable). Priority is modal → page fullscreen → solo view
- Card header buttons wrap to a second row instead of being clipped — the OBS Media Countdown settings gear was cut off at every window width
- The Timer **SOUND** switch is persisted between sessions, and now defaults to **ON** to match the OBS Media Countdown card

---

## v2.1.0 — 2026-08

**Major release: OBS integration goes deep.**

### New — OBS Media Countdown card
- New fourth card that connects to **OBS Studio via WebSocket v5** and displays a live countdown of the media source currently playing (Media Source, VLC playlists, playlist plugins)
- **Auto mode** — detects the playing source in the program scene, ignoring looping backdrops and off-air sources (nested scenes and groups resolved)
- **Source Filter** — pick exactly which sources Auto mode should ever consider, checkbox list grouped by scene. Unchecked sources are always ignored, even if they're the only one live. New sources are checked by default. `Shift+Click` a source to select it alone. Select All / Deselect All buttons. Always accessible from the card header
- **Audio / Video type switches** — narrow the source list to video files or audio files only, detected by file extension
- Sources without a duration (images, color/text generators, browser sources, webcam/screen/game captures) are excluded from the list automatically
- **STAND BY** state — while no source is playing, the dial shows "STAND BY" in amber instead of a blank timer, with the current OBS scene name underneath. The scene name stays visible once media starts too
- Gorgy dial + media name, scene name, progress bar, elapsed/remaining — both views always visible
- Voice cues at 5 min, 2 min, 1 min, 30 s, 20 s and 10 → 1 s (same set as the Timer)
- Connection status via Lucide wifi icons — green when connected, red when disconnected — auto-reconnect every 3 s
- Dedicated OBS Browser Source URLs: dial only (`?tool=media&obs=1`) or full card (`?tool=media`)

### New — Layout
- **2 × 2 grid** — four cards, equal columns
- **Drag & drop** — grab any card by its title to swap positions; layout is saved and restored
- **Resizable grid** — drag the divider between columns or rows; double-click to reset; saved and restored
- **HIDE button** on every card — collapse a card to its title bar when unused
- **SOLO button** replaces per-card full screen — shows a single card in-page; `F1`–`F4` toggle solo per tool, `Esc` exits
- Dial text now scales to the card's actual on-screen size (not just the browser window), so it keeps fitting the ring when columns are resized or a card goes solo

### New — Audio
- **Master volume slider** in the top bar, controlling all voice cues; click the icon to mute/unmute; saved and restored
- Timer sound cues now match on both Timer and OBS Media Countdown

### Improved
- Timer and dials hide the hours when zero (`05:00` instead of `00:05:00`)
- Dial typography unified across Stopwatch, Timer and OBS Media (mono, tabular figures)
- Timer preset buttons redesigned: uppercase, larger, more readable
- OBS Media dial fully matches the Timer dial (ring thickness, bezel, glow, colors)

### Under the hood
- Single HTML file, still fully offline for Clock / Stopwatch / Timer (OBS card requires a local OBS WebSocket connection)
- All preferences persisted in the browser: card order, grid sizes, collapsed cards, volume, sound switches, source filter selection, WebSocket settings

---

## v1.6 — 2026-07
- OBS button moved rightmost on each card
- Full English audit (UI + source code)
- GPL-3.0 license header, open-sourced at github.com/noar-justedit/top

## v1.5 — 2026-07
- OBS mode: `?tool=`, `?obs=1`, `?dial=1` URL parameters
- Per-card ⬡ OBS button with copyable Browser Source URLs
- Auto-hiding control panel in OBS mode

## v1.4 — 2026-06
- 15 embedded voice files (5 min → 1 s), sound switch
- Adaptive clock font scaling

## v1.2 — 2026-06
- Live timer adjustment while running, cumulative presets
- Overtime mode with blinking badge
- Full keyboard control (Stream Deck / Companion ready)
- Portrait/landscape layouts, per-tool full screen, shortcuts popup

## v1.0 — 2026-06
- Initial release: clock, stopwatch, countdown timer in one standalone HTML file
