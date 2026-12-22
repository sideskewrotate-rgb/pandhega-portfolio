# Music Analyzer (Audio DSP Engine)

**Domain:** Software Engineering / Audio DSP  
**Status:** Implemented & Tested  
**Role:** Independent project

## Overview
A modular Python command-line tool and DSP library (`music_analyzer`) that analyzes recorded songs (MP3, WAV, FLAC, M4A, OGG, AIFF) to extract beat/tempo grids, musical key (*nada dasar*), and monophonic bass lines, exporting terminal reports, structured JSON, and DAW-ready multi-track MIDI files.

## Problem
Transcribing tempo grids, musical keys, and bass lines from full-band recordings manually is slow, while heavyweight deep-learning stem-separation models add large downloads and high compute overhead for quick local workflows.

## Objective
Build a fast, lightweight, deterministic local Python DSP pipeline that accurately extracts rhythm, key, and bass lines from full-band mixes without requiring external AI model downloads.

## Architecture & Modules
- `audio_io.py` — Multi-format audio loading with automatic `ffmpeg` decoding fallback, safe normalization, and Harmonic-Percussive Source Separation (HPSS).
- `beat_detector.py` — Tempo (BPM), median inter-beat interval, tempo stability, beat timestamps, and downbeat estimation with configurable time signatures (`4/4`, `3/4`, etc.) and fallback for drumless tracks.
- `key_detector.py` — Automatic A4 tuning calibration + Chroma CENS (resistant to loud bass masking) + combined Krumhansl-Schmuckler and Temperley tonal profiles, outputting tonic/mode, Camelot wheel code, relative key, and top candidates.
- `bass_detector.py` — Zero-phase 4th-order Butterworth bandpass filtering (36–260 Hz) on harmonic stems, probabilistic YIN (pYIN) pitch tracking (`frame_length=4096`), contiguous voiced median smoothing, note segmentation, bar-by-bar progression summaries, and optional beat-grid quantization (`1/4`, `1/8`, `1/16`).
- `exporters.py` & `__main__.py` — Human-readable terminal report formatter, JSON serializer, and multi-track MIDI (`.mid`) exporter containing tempo maps, click track, and bass track.

## Technology
Python 3.12, NumPy, SciPy, librosa, soundfile, mido, FFmpeg, Pytest.

## Evidence & Results
- Automated synthetic multi-instrument test suite (`tests/test_analyzer.py`) passed: **4 passed in 2.65s**.
- Verified full-band C Major 120 BPM mix (drums + chords + `C2 -> G1 -> A1 -> F1` bass): accurately detected key (`C Major / 8B`), 8/8 bass notes, JSON output, and MIDI export.
- Verified full-band A Minor 100 BPM mix (`A Minor / 8A`), silent-audio edge case handling, and CLI end-to-end execution with `--quantize 16`.

## Limitations
Lightweight DSP relies on harmonic/percussive separation and low-frequency bandpass filtering; dense mixes with heavy sub-bass kick overlap or polyphonic bass chords can still introduce occasional octave or pitch-tracking ambiguity compared to full neural stem separation.

## Next Steps
Evaluate optional AI stem-separation mode (e.g., Demucs) as an opt-in CLI flag and add visual piano-roll / beat-grid PNG exports.
