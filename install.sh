#!/usr/bin/env bash
# Coquette — Linux/macOS installer
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
dest="$(spicetify path userdata)/Themes/Coquette"

mkdir -p "$dest"
cp "$here/color.ini" "$here/user.css" "$here/theme.js" "$dest/"

spicetify config current_theme Coquette color_scheme base
spicetify config inject_css 1 replace_colors 1 overwrite_assets 1 inject_theme_js 1
spicetify apply
echo "Done! Open the avatar menu > Coquette to switch color schemes."
