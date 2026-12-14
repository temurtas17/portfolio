---
title: Zigsum
summary: A puzzle game for iOS and Android where you solve arithmetic puzzles by drawing a path through numbers. The first game from Temurtas Studios.
role: Design & development
start: '2026'
status: in-progress
stack: [React Native, Expo, TypeScript, Expo Router, SVG]
featured: true
links:
  - label: App page
    href: https://apps.temurtas.net/en/zigsum/
  - label: Privacy
    href: https://apps.temurtas.net/en/zigsum/privacy/
  - label: Support
    href: https://apps.temurtas.net/en/zigsum/support/
order: 4
---

## Overview

Zigsum is the first mobile game I am building as Temurtas Studios. Starting from a number, you draw a path with your finger; each cell you enter applies its operation (+, −, ×, ÷) to your number, and you must land on the target exactly. The game is getting ready to launch on the App Store and Google Play in Turkish and English.

## Modes

- **Number Path:** 100 levels with steadily rising difficulty. Some levels require visiting every cell before reaching the target.
- **Daily Vault:** Everyone gets the same 4-digit code each day, to be cracked in 5 tries from clues that tell how many digits are in the right or wrong place. Difficulty ramps up over the week, with streaks, stats and a shareable result card.

## Technical notes

- iOS and Android from one codebase with React Native and Expo
- Expo Router for navigation, SVG for drawing the board
- Levels come from a generator and solver, and a script verifies that each one has exactly one perfect solution
- The Daily Vault is generated on device from a date-based seed, so everyone sees the same puzzle on the same day with no server
