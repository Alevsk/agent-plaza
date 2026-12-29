#!/usr/bin/env bash
set -euo pipefail

# Generate Hi-Bit sound effects for Agent Plaza using ElevenLabs CLI
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SFX_DIR="${ROOT_DIR}/web/public/sfx"
mkdir -p "${SFX_DIR}"

if ! command -v elevenlabs &>/dev/null; then
  echo "Error: elevenlabs CLI not found. Please install it first." >&2
  exit 1
fi

echo "==> Generating retro sound effects using ElevenLabs CLI..."

elevenlabs text-to-sound-effects convert \
  --text "crisp 8-bit retro video game menu button click, clean pixel UI tap" \
  --duration-seconds 0.5 \
  -o "${SFX_DIR}/ui-click.mp3"

elevenlabs text-to-sound-effects convert \
  --text "cheerful 8-bit retro video game spawn power-up chime, arcade pixel blip" \
  --duration-seconds 1.0 \
  -o "${SFX_DIR}/ui-spawn.mp3"

elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit arcade portal warp whoosh chime, pixel art dimension transition" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/ui-switch-theme.mp3"

elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit mechanical keyboard typing clatter, subtle computer terminal clicks" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/agent-work.mp3"

elevenlabs text-to-sound-effects convert \
  --text "pleasant 8-bit retro game task complete chime, positive achievement level up ding" \
  --duration-seconds 1.0 \
  -o "${SFX_DIR}/agent-complete.mp3"

elevenlabs text-to-sound-effects convert \
  --text "cute 8-bit retro video game pixel cat meow, playful electronic kitty chime" \
  --duration-seconds 0.8 \
  -o "${SFX_DIR}/pet-cat.mp3"

elevenlabs text-to-sound-effects convert \
  --text "cute 8-bit retro video game pixel dog puppy bark, friendly arcade yip" \
  --duration-seconds 0.8 \
  -o "${SFX_DIR}/pet-dog.mp3"

elevenlabs text-to-sound-effects convert \
  --text "cute 8-bit sci-fi robot electronic droid beep, friendly synthetic chirp" \
  --duration-seconds 0.8 \
  -o "${SFX_DIR}/pet-robot.mp3"

elevenlabs text-to-sound-effects convert \
  --text "subtle retro 8-bit notification pop chime, gentle arcade alert blip" \
  --duration-seconds 0.8 \
  -o "${SFX_DIR}/toast-notification.mp3"

echo "==> Generating contextual theme work sound effects..."

# Office contextual work: mechanical keyboard clatter & typing
elevenlabs text-to-sound-effects convert \
  --text "retro mechanical keyboard clattering typing sounds, subtle cherry mx brown switches and spacebar click" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-office.mp3"

# Cowboys contextual work: blacksmith anvil & horseshoe forge strike
elevenlabs text-to-sound-effects convert \
  --text "retro wild west blacksmith forge hammer striking iron anvil, horseshoe metal clink and frontier workshop clatter" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-cowboys.mp3"

# Medieval contextual work: arcane alchemy bubbling & quill on parchment
elevenlabs text-to-sound-effects convert \
  --text "retro medieval fantasy alchemy bubbling glass potion, quill pen scratching parchment paper, gentle arcane apothecary craft" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-medieval.mp3"

# Japanese contextual work: dojo wooden bokken clack & zen bamboo knock
elevenlabs text-to-sound-effects convert \
  --text "japanese martial arts wooden dojo bokken sparring clack, zen bamboo shishi odoshi water dropper knock, calligraphy ink brush" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-japanese.mp3"

# WW1 contextual work: crank field telephone ring, trench whistle & telegraph ticks
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit WW1 crank field telephone magneto bell ring, brass trench whistle chirp, vintage telegraph morse clicks" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-ww1.mp3"

# WW2 contextual work: military teletype morse code & radio cipher
elevenlabs text-to-sound-effects convert \
  --text "vintage military telegraph morse code key clicking, mechanical teletype typewriter clatter, WWII bunker radio cipher" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-ww2.mp3"

# Cyberpunk contextual work: cyberdeck hacking & neon synth terminal
elevenlabs text-to-sound-effects convert \
  --text "sci-fi cyberpunk cyberdeck rapid keyboard keystrokes, high-tech neon terminal data hacking clicks, synthesizer digital pulse" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-cyberpunk.mp3"

# Pirates contextual work: ship bell chime, wooden rigging creak & compass click
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit pirate ship brass bell chime, wooden deck rigging creak, nautical compass click" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-pirates.mp3"

# Space contextual work: orbital telemetry console beeps & radar ping
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit sci-fi space station telemetry console beeps, orbital radar ping, futuristic airlock computer chime" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-space.mp3"

# Forest contextual work: elven crystal harp pluck & moonwell water droplet
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit enchanted forest elven crystal harp pluck, magical moonwell water droplet chime, fairy sparkle" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-forest.mp3"

# Egypt contextual work: limestone hieroglyph chisel & papyrus scroll rustle
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit ancient egypt stone chisel tapping hieroglyphs, papyrus scroll rustle, mystical golden temple chime" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-egypt.mp3"

# Steampunk contextual work: brass clockwork gears & copper steam valve puff
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit steampunk brass clockwork gears clicking, gentle copper steam valve puff, mechanical analytical loom clatter" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-steampunk.mp3"

# Arctic contextual work: glacial ice laser scan & aurora synth chime
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit arctic ice crystal laser scan ping, sub-zero sonar pulse, shimmering aurora borealis synth chime" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-arctic.mp3"

# Geo-Front contextual work: hex alert klaxon blip, oracle computer chirps & LCL bubbling
elevenlabs text-to-sound-effects convert \
  --text "retro 8-bit anime mecha command bridge alert blip, supercomputer data chirps, low bubbling liquid in a glass capsule" \
  --duration-seconds 1.2 \
  -o "${SFX_DIR}/work-geofront.mp3"

echo "==> All sound effects generated successfully in ${SFX_DIR}:"
ls -lh "${SFX_DIR}"
