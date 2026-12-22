# Procedural Short-Film Studio (Code-Generated Video)

**Domain:** Creative Systems / Software & AI  
**Status:** Implemented & Tested  
**Role:** Independent project

## Overview
A code-driven short-film production workflow creating complete animated films—visuals, camera choreography, procedural audio synthesis, and mastered MP4 exports—entirely through Python and JavaScript rendering pipelines without stock footage or generic image-to-video shortcuts.

## Problem
AI video generators often struggle with frame-exact timing, character continuity, typography readability, and repeatable revisions across multi-scene narratives.

## Objective
Produce deterministic, style-faithful short films with explicit scene/timing specifications, custom rendering code, synchronized procedural soundtracks, and automated technical quality control.

## Notable Productions Implemented
1. **TIME WILL TELL (Urban Sketch · Pen & Wash)**
   - 60-second vertical (`1080 × 1920`, 30 FPS, 1,800 frames) surreal psychological short film.
   - Custom Python rendering engine (`sketch_engine.py`, `scenes.py`, `render_video.py`) simulating cream cold-press paper tooth, wobbling sepia fineliner strokes, off-register translucent watercolor washes, frayed margins, 12 FPS character boil, and 30 FPS camera moves.
   - Original 72 BPM lo-fi jazz score and environmental foley synthesized in Python (`compose_mix.py`) and mastered to `-14 LUFS`.
2. **Sejarah Purwokerto (2D Pixel RPG Chronicle)**
   - Historical educational short film rendered in pixel-art RPG style using HTML5 Canvas, JavaScript scene choreography, custom 8-bit/16-bit atmospheric pentatonic score synthesis (`mix.py`), voice-over mixing, and SRT subtitle export.

## Technology
Python, Pillow, NumPy, JavaScript, HTML5 Canvas, Three.js, FFmpeg, Lemo-Opuscar workflow.

## Evidence & Results
- **TIME WILL TELL (`time-will-tell.mp4`)** verified directly via `ffprobe` and contact-sheet visual QC:
  - H.264 (`avc1`, `yuv420p`), `1080 × 1920`, `30 FPS`, exact `1800` frames (`60.000000 s`), `54.7 MB`.
  - AAC-LC `48000 Hz` stereo audio mastered with FFmpeg `loudnorm=I=-14:TP=-1.2:LRA=7`.
  - Documented deliverables: `TREATMENT.md`, `SCENE_SPEC.md`, `QC_REPORT.md`, `build.sh`, poster, and contact sheet.

## Limitations
Procedural rendering requires writing custom scene geometry and motion code per story, which trades initial authoring time for deterministic control and repeatability.

## Next Steps
Package reusable visual style primitives and audio synthesis modules to accelerate future educational and technical-explainer short films.
