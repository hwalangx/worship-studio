# Worship Studio

### Offline worship presentation software for churches

[![License: Noncommercial](https://img.shields.io/badge/License-Noncommercial-d6a46c)](LICENSE) ![Runs offline](https://img.shields.io/badge/Runs-offline-386e57) ![Languages](https://img.shields.io/badge/UI-English%20%2F%20한국어-536d91)

**English** · [한국어](README.ko.md)

An offline HTML5 console for managing songs and sending lyrics to a separate output window. **No songs or lyrics are bundled with the application.**

No installation, build step, account or server is needed. Open the downloaded HTML file in Chrome or Edge.

## Start here

**[Download ZIP](https://github.com/hwalangx/worship-studio/archive/refs/heads/main.zip)** · [Quick start](#1-download-and-start) · [Keyboard controls](#5-live-output-and-shortcuts) · [Report a bug](https://github.com/hwalangx/worship-studio/issues/new?template=bug_report.md) · [한국어 안내](README.ko.md)

A single HTML file for preparing lyrics, organizing a service running order and sending slides to a projector. English is the default; Korean is one click away. No registration, cloud account or bundled song catalog.

| For the operator | For the congregation |
| --- | --- |
| Searchable song library and service playlists | A clean, separate lyrics output window |
| Click-to-live slides and keyboard navigation | Top, center or bottom text placement |
| Multi-slide editing and blank interludes | 31 animated backgrounds and 8 solid colors |
| Portable HTML backup with your own content | A preview that follows the output aspect ratio |

**Free for noncommercial use, including ordinary church services with voluntary offerings. Sales and commercial use require prior written permission.** See [LICENSE](LICENSE) and the [Korean explanation](LICENSE.ko.md). This is source-available software, not an unrestricted open-source license. No song or lyric rights are included.

## Screenshots

### Operator console

![Current English interface with library, playlists, lyric cards, backgrounds, editor and live preview](docs/images/studio-en.jpg)

### Live output

![A separate output window with a cross-at-dawn background and demonstration text](docs/images/live-output.jpg)

Screenshots use demonstration text only. The distributed application starts with an empty library. The operator screenshots show the current interface, including its language selector.

## 1. Download and start

1. Select **Code → Download ZIP** on this repository.
2. Extract the ZIP.
3. Open `index.html` in Chrome or Edge.
4. Select **+ Add song** to create your first song.

The GitHub code viewer does not run the application. Download the file and open it locally.

**English is the default on first use.** Use the selector at the top to switch to **한국어**. Your selection is remembered in the browser and included in saved portable HTML files. Existing users keep their previously selected language.

Song titles, lyrics and custom folder names are never automatically translated. Section labels, interface text, background names and dialogs switch with the interface language.

## 2. Workspace

| Area | Purpose |
| --- | --- |
| Upper left: Library | Original songs and library folders |
| Lower left: Playlists | Service running orders |
| Center: Slide cards | Select, edit, arrange and send slides live |
| Lower center: Backgrounds | Choose a solid color or animated background |
| Upper right: Live output | Preview, text position and blackout |
| Lower right: Song editor | Edit the selected slide or all lyrics |

Drag the vertical and horizontal dividers to resize panels. Double-click a horizontal divider to restore its default split.

An orange border marks the selected slide. A green indicator and **LIVE** badge identify the slide currently on output.

## 3. Add songs and edit lyrics

1. Select **+ Add song** in the Library.
2. Enter a **Song title** in the editor.
3. Select **All lyrics**.
4. Enter the text, separating slides with a blank line.
5. Select **Save changes · Download HTML** to keep a portable backup.

Example structure:

```text
First slide, line one
First slide, line two

Second slide, line one
Second slide, line two

[Interlude]

Final slide
```

Line breaks within a block remain on the same slide. `[Interlude]` creates a blank, background-only slide; the Korean marker `[간주]` is also supported.

### Edit one slide

Click a slide card to send it live and show its text in **Selected slide**. Edit the text there. Input is committed to the data and card after about 250ms.

To put an edited slide on output, click its card again or select **Go live**. Editing does not automatically change the currently displayed output. Save an HTML backup when you want a portable file.

In Selected slide mode, all text belongs to that single slide. Use **All lyrics** to split a song into multiple slides.

## 4. Library and playlists

### Library folders hold original songs

- Select **+ Folder**, then enter a name.
- Drag a song onto a library folder to move it.
- Each original song belongs to only one folder.
- **All songs** is a view of the entire library, not a duplicate copy.
- Deleting a folder moves its songs to **Unfiled**.
- **Delete song** removes the original and its references in playlists.

### Playlists hold running orders

1. Create a folder under **Playlists**, such as Sunday Service.
2. Select a song in the Library.
3. Select the destination playlist folder and choose **+ Add selected song**.
4. Alternatively, drag a library song onto a playlist folder.
5. Use **↑ / ↓** beside an entry to change its order, or **×** to remove it.

**The same song can be added more than once.** Playlist entries reference the original song, so edits to that song appear wherever it is used. Removing an entry or deleting a playlist folder does not delete the original.

## 5. Live output and shortcuts

### Connect a projector or second monitor

1. In Windows display settings, select **Extend**.
2. Select **Open output**. Allow pop-ups if the window is blocked.
3. Move the output window to your projector or second monitor.
4. Press **F11** in the output window for fullscreen.
5. Return to the operator console and click a slide.

Use the same computer and browser for both windows.

| Action | Result |
| --- | --- |
| Click a slide card | Send that slide live |
| → | Next slide and go live |
| ← | Previous slide and go live |
| Space | Next slide and go live |
| ↑ / ↓ | No lyric navigation |
| Go live | Send the selected slide |
| Blackout | Hide both lyrics and background |
| Clear lyrics | Remove text while keeping the background |

Navigation stops at the first and last slides. Shortcuts do not navigate slides while you are editing text or using a selection menu.

You can select songs and slides during blackout. **The screen remains black until you disable blackout.**

Selecting a song normally starts with its first slide. Selecting a lyric-search result starts with its first matching slide.

## 6. Select, copy and arrange slides

- **Checkbox:** select slides without going live.
- **Ctrl+click:** add or remove a slide from the selection.
- **Shift+click:** select a range.
- **Select all:** select every slide in the current song.
- **Copy selected / Ctrl+C:** copy the selected slides and section labels.
- **Paste / Ctrl+V:** insert copies after the selected slide, including into another song.
- **Delete selected / Delete:** remove selected slides after confirmation.

Clipboard shortcuts in text fields keep their normal text-editing behavior. Slide copying uses the application's internal clipboard. Paste text from other applications into the lyrics editor.

Drag cards to rearrange them. Use the section menu beside a card number to select Intro, Verse, Chorus, Bridge, Interlude or another available label. When a full sequence repeats under the same label, each pass gets its own count. Two passes of five slides each start at **1/5**. Repeating just one line does not split the section.

For variations, open the section menu on the first card of the next pass and select **Start a new pass here**. Use **Join previous pass** to remove a boundary or **Use automatic detection here** to clear a manual setting. Turning off Progress also hides the pass number.

A title, blank slide, untagged card or different section ends the group. The card range appears beside the song title.

The preview and output show progress at the bottom right, from **Verse 1 · Start · 1/4** to **Verse 1 · End · 4/4**. Under **Live output**, turn off **Progress** to keep only **Verse 1**. Turn off **Show sections** to hide the whole label. Your progress preference is remembered when you restore the label or save the HTML. Neither switch changes the operator cards or PowerPoint exports.

**+ Blank slide** inserts a background-only slide after the selected slide.

## 7. Search, backgrounds and text position

### Search titles and lyrics

Enter part of a title or lyric in the top search box. Search respects the selected library folder; choose **All songs** to search the whole library.

Click a result to jump to and send its first matching lyric slide. If only the title matches, it opens the first slide. Clear the search box to show all songs in the selected folder.

### Solid colors and animated backgrounds

Select a song, then click a thumbnail in **Backgrounds**. The selection is saved for that song. All **8 solid colors and 31 animated backgrounds** work offline.

Choose **Solid colors → Black** for white lyrics on pure black. **Blackout** hides the lyrics too. Solid colors pause animation and carry over to your saved HTML and PPTX slides.

Changing the current live song's background updates output. Blackout remains enabled if it was already on.

### Font size, position and preview

Use **Live output → Font size** to resize lyrics in the preview and output window immediately. The slider applies to all songs, from 50% to 200% in 5% steps. **Reset** restores 100%. Long slides shrink to fit without changing your setting. The browser and **Save HTML** remember the setting. PPTX exports also use it as the starting size.

In **Live output → Font & sizes**, choose a font under **All lines** and toggle **B** for bold or **I** for italic. Each line can also have its own font and style. Use **↶** on a line to follow the main style again or beside **All lines** to restore the default font and style. Fonts are not embedded. Another computer may substitute fonts it does not have.

Use the sliders to scale each line from 50% to 200% of the master font size. For example, try 110% for the original, 75% for pronunciation and 90% for translation. A manual line break starts a new line. Wrapped words keep their original size. Enable **Customize this song** to override the shared settings for the current song. Turning it off removes the override. The preview, output window, HTML backup and PPTX export all use these sizes.

Choose **Top**, **Center** or **Bottom** under **Text position**.

The preview scales the actual output layout to fit its panel, preserving text wrapping and aspect ratio. Before an output window is opened, the default reference is 1920×1080. Resizing the preview panel does not resize the output window.

## 8. Save, back up and move to another computer

| Storage method | Purpose |
| --- | --- |
| Browser autosave | Continue working in the current browser |
| Save HTML | Download a new file containing data and settings |

Select **Save HTML** or **Save changes · Download HTML** to download a file such as:

```text
worship_clean_console_studio_20261128120405.html
```

The suffix is `yyyymmddhhmmss` in Korea Standard Time. The original file is not overwritten.

To move your work:

1. Save an HTML file on the current computer.
2. Copy that downloaded file to the other computer.
3. Open it in Chrome or Edge.

The saved file includes songs, lyrics, blank slides, section labels, backgrounds, folders, playlists, interface language and main panel settings.

If the destination browser already has data, saved timestamps determine which data is newer. Opening an older portable file does not automatically overwrite more recent browser work.

Back up before clearing browser data and after preparing a service. Downloading the repository's empty `index.html` does not transfer your songs: take your own saved HTML file.

Personal saved HTML files contain your entered lyrics. Keep them separate from the empty distribution file.

## 9. Troubleshooting

| Problem | Check |
| --- | --- |
| Output window does not open | Allow pop-ups, then try Open output again |
| Output stays black | Check whether Blackout is on |
| Edited lyrics do not appear on output | Click the slide again or select Go live |
| Search finds no songs | Select All songs and try part of a title or lyric |
| Another computer shows no songs | Open your personal saved HTML, not the empty distribution |
| Animation stutters | Close heavy applications or select a simpler background |
| The old interface still appears | Close both windows and reopen the updated HTML |
| Interface remains Korean after updating | A previous language choice is retained; select English at the top |

Multiple communication methods help reconnect output after a console refresh. Local-file browser policies can vary. Check both windows, fullscreen and your projector on the actual service computer before use.

## Development and verification

No build step is required. Run the included smoke check with Node.js:

```sh
node smoke.cjs
```

It checks JavaScript syntax, empty startup, storage isolation, background registration, portable snapshots and basic interface translation. Browser checks also cover English first use, switching languages and restoring a saved Korean choice.

These checks do not measure projector compatibility or GPU performance. Direct execution in Chrome 142 has not been verified.

## License and contributing

[Worship Studio Noncommercial License 1.0](LICENSE) permits noncommercial use, modification and redistribution while keeping the notices and restrictions. Commercial use and sales need prior written permission from the repository owner. Church offerings, tithes and voluntary donations do not by themselves make ordinary worship use commercial.

See [CONTRIBUTING.md](CONTRIBUTING.md) to report a bug or propose improvements. Do not submit copyrighted lyrics, personal saved HTML files or credentials. If this helps your service team, a GitHub star can help other churches find it.

## Export a song to PowerPoint

Choose a song and click **Download PPTX**. Pick one of 20 still backgrounds or **Use song background**. The section name, start and end cues and progress appear at the bottom right of tagged lyric slides. Choose English, Korean or Off. Title slides and blank interludes stay free of labels.

Preview slides with the arrows, then select **Save PPTX**. Each card becomes a 16:9 slide with separately editable lyrics and section labels. **Save background as PNG** downloads the selected image at 1920 × 1080. These options leave live output unchanged.

## Rename a song

Select a library song and click **Rename song**, or edit **Song title** in the editor and click **Rename** (Enter also works). The song keeps its lyrics, folder and playlist references. The current output title updates when that song is live; blackout remains enabled. Use **Save HTML** to take the renamed library to another computer.
