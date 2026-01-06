# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

aibou is a desktop application that connects Claude Code with Web Speech API, built with Tauri 2.x.

## Development Commands

```bash
# Start development server (Tauri + Vite)
pnpm run tauri dev

# Build production app
pnpm run tauri build

# Frontend only (no Tauri window)
pnpm dev
```

## Architecture

```
src/           # Vue 3 frontend (TypeScript)
├── main.ts    # App entry, PrimeVue setup
├── App.vue    # Root component
└── style.css  # TailwindCSS entry point

src-tauri/     # Rust backend (Tauri 2.x)
├── src/
│   ├── main.rs  # Tauri entry point
│   └── lib.rs   # Tauri commands
└── tauri.conf.json  # Tauri configuration
```

## Tech Stack

- **Desktop**: Tauri 2.x (Rust)
- **Frontend**: Vue 3 + TypeScript
- **UI**: PrimeVue 4 (Aura theme) + TailwindCSS 4
- **Build**: Vite 6, pnpm

## Key Configuration

- Dev server runs on port 1420
- TailwindCSS configured via `@tailwindcss/vite` plugin
- PrimeVue uses Aura preset theme
