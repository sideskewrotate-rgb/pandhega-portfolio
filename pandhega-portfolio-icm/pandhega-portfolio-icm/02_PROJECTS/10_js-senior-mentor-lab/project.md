# JS Senior Mentor Lab

**Domain:** Software Engineering / AI & Education  
**Status:** Implemented  
**Role:** Independent project

## Overview
An interactive local web application (`js-learning-lab`) designed to teach JavaScript fundamentals and web development through explicit mental models, step-by-step memory reference visualization, an in-browser code sandbox, and Google Gemini-powered conceptual quiz grading.

## Problem
Beginner coding tutorials often rely on dense one-liners and implicit variable substitutions that obscure how values, object references, and array transformations behave in memory, while standard multiple-choice quizzes cannot evaluate whether a learner genuinely understands *why* an answer is correct.

## Objective
Build a structured, beginner-friendly interactive learning lab aligned to a 6-phase Web Development & Sales Dashboard roadmap, combining explicit step-by-step code clarity with AI-evaluated conceptual explanations.

## Architecture & Features
- **Zero-Dependency Node.js Server (`server.js`)**: Serves static frontend assets, auto-detects `GEMINI_API_KEY` from `.env`, and exposes `/api/status`, `/api/grade`, and `/api/ask` endpoints to the Google Gemini REST API.
- **Structured Curriculum (`lessons-data.js`)**: Tracks a 6-phase roadmap (`PHASE_01` JavaScript Fundamentals through `PHASE_06` Testing & Deployment) with `localStorage` completion tracking and deep modules for Object Reference vs Map, Reduce, Sort, CRUD, and Destructuring/Spread.
- **Step-by-Step Memory Simulator**: Interactive flow diagrams and step controls highlighting active lines alongside live Variable & Heap Memory Address cards (`#A1` vs `#B1`) to demonstrate mutation vs immutable copying.
- **In-Browser Code Sandbox**: Safe vs dangerous pattern comparisons with a runnable JavaScript editor and live console output.
- **AI Senior Mentor Grader**: Combined multiple-choice + free-text explanation quizzes graded by Gemini (0–100 score, mental-model feedback, and interactive Q&A mentor box).

## Technology
Node.js, HTML5, CSS3, Vanilla JavaScript, Google Gemini REST API.

## Evidence & Results
- Implemented and syntax-checked (`node --check` passed on `server.js`, `lessons-data.js`, and `app.js`).
- Local server verified running on `http://localhost:3456` with `.env` Gemini API key detection active.

## Limitations
Built as a local personal learning environment; does not include multi-user authentication, cloud database persistence, or production rate limiting.

## Next Steps
Author remaining interactive lesson content for Phases 02–06 (Functions, HTML/CSS, DOM Manipulation, Sales Dashboard, and Deployment).
