# Coquette

A soft, romantic Spicetify theme: blush pinks, cream, lilac and baby blue, with
bows, ribbons and hearts used sparingly. Five color schemes (four light, one dark),
an in-app scheme switcher, and decorations you can turn off.

## Install

**Windows:** extract the zip and run
`powershell -ExecutionPolicy Bypass -File .\install.ps1`.
**Linux / macOS:** run `./install.sh`.

### Manual
1. Run `spicetify path userdata` and open the `Themes` folder.
2. Create `Themes/Coquette` and put `color.ini`, `user.css` and `theme.js`
   **directly inside it** (no nested folder).
3. Apply:
```
spicetify config current_theme Coquette color_scheme base
spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
spicetify apply
```

### From the Spicetify Marketplace
Marketplace only installs themes when `current_theme` is `marketplace`:
```
spicetify config current_theme marketplace color_scheme ""
spicetify apply
```
Then open Marketplace > Themes > Coquette > Install.

## Color schemes
| Name             | `color_scheme` | Accent    | Look                      |
|------------------|----------------|-----------|---------------------------|
| Blush Pink       | `base`         | `#DE5F86` | blush & rose (default)    |
| Cherry Cream     | `cherry`       | `#B5233D` | cream with cherry red     |
| Baby Blue Ribbon | `ribbon`       | `#4F8FCB` | powder blue               |
| Lilac Lace       | `lilac`        | `#9B72CF` | soft lavender             |
| Midnight Rose    | `midnight`     | `#F28AAB` | dark burgundy, pink bows  |

Switch from the terminal (`spicetify config color_scheme lilac` then
`spicetify apply`) or in-app: avatar menu > **Coquette**.

## Avatar menu > Coquette
- **Color schemes** — switch instantly; your choice is remembered. Until you pick
  one, the scheme from your config / Marketplace is used.
- **Decorations (bows & hearts)** — a ribbon line on the player, a bow on the cover,
  bows on hovered cards and a faint heart wallpaper. On by default.
- **Heart cursor** — a little heart instead of the arrow. Off by default.

## Customize
- Colors: `color.ini` (and the `SCHEMES` list at the top of `theme.js` for the in-app menu).
- Details: `user.css`. The `--cq-*` tokens at the top derive from the active scheme.
- Default Spotify fonts: delete the `@import` line and the Typography block in `user.css`.

## Known issues
Light themes are harder than dark ones: Spotify hard-codes some white/black text.
If a spot is unreadable, open an issue with a screenshot or the element's HTML
(`Ctrl+Shift+I` > inspect). Spotify also renames CSS classes often.

## Publishing to the Spicetify Marketplace
1. Create a public repo (e.g. `coquette`) and push the contents of this folder to its **root**.
2. Add the `spicetify-themes` topic and enable GitHub Pages (Settings > Pages >
   Deploy from a branch > `main` > `/ (root)`), so the `include` URL in `manifest.json` works.
3. Add a `preview.png` (a real screenshot of the theme in Spotify).

## License
MIT
