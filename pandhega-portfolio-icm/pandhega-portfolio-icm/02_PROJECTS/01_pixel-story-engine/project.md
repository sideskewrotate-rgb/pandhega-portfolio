# Pixel Story Engine

**Domain:** Software Engineering / Creative Production  
**Status:** Implemented and tested according to project history  
**Role:** Independent project

## Overview
A modular Python-based video production system designed to transform structured scene descriptions, registered assets, animation instructions, and audio into rendered pixel-art video.

## Problem
Pixel-art video production requires multiple connected stages: asset management, scene composition, animation, audio synchronization, rendering, and quality control. Ad hoc workflows can cause inconsistency and make revisions difficult to track.

## Objective
Create a repeatable production pipeline with modular components, explicit data contracts, and validation at each stage.

## Core Modules
- Resolution & Composition Engine
- Asset Registry and Asset Management
- Scene Editor and Blockout Engine
- Annotation and Patch Engine
- Animatic Engine
- Final Video Production Engine
- Automated Quality Control
- Optimization Layer

## Technology
Python, Pillow, FFmpeg, JSON Schema, Pytest.

## Technical Features Documented
- Asset metadata and hashing
- Duplicate, usage, and unused asset tracking without automatic deletion
- Scene validation with errors and warnings
- Blockout previews in landscape and portrait
- Annotation and patch operations with conflict detection, approval, rollback, and pixel diff
- Integer-snapped animation primitives and timeline validation
- H.264/AAC rendering and ffprobe verification
- Visual, audio, and timeline quality checks
- Context routing, dependency graph, revision store, and token usage tracking

## Limitations
This is a personal production-engine project. Do not describe it as a commercial video editor or claim production deployment without evidence.
