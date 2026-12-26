---
title: "Safe & Sum"
summary: An iOS and Android game where you solve mental math puzzles by drawing a path and crack the codes of two safes every day. The first game from Temurtas Studios.
role: Design & development
start: '2026'
status: in-progress
stack: [React Native, Expo, TypeScript, Expo Router, SVG]
featured: true
links:
  - label: App page
    href: https://apps.temurtas.net/en/safe-and-sum/
  - label: Privacy
    href: https://apps.temurtas.net/en/safe-and-sum/privacy/
  - label: Support
    href: https://apps.temurtas.net/en/safe-and-sum/support/
order: 4
---

## Overview

Safe & Sum is the first mobile game I am building as Temurtas Studios. Starting from a number, you draw a path with your finger; each cell you enter applies its operation (+, −, ×, ÷) to your number, and you must land on the target exactly. Every day also brings two safes and a run that is the same for everyone. The game is getting ready to launch on the App Store and Google Play in Turkish and English.

## Modes

- **Number Path:** 200 levels with steadily rising difficulty. Some require passing through every cell or through checkpoints before reaching the target.
- **Code Safe:** Find a four-digit code in five tries from clues that tell how many digits are in the right or wrong place.
- **Math Safe:** Work out the digits of four dials in three tries from clues like "A + D = 9".
- **Daily Run:** The same eight puzzles for everyone, with points adding up on a weekly leaderboard in Game Center and Google Play Games.

## Technical notes

- iOS and Android from one codebase with React Native and Expo
- Expo Router for navigation, SVG for drawing the board
- Levels come from a generator and solver, and a script verifies that each one has exactly one solution
- The safes and the Daily Run are generated on device from a date-based seed, so everyone sees the same puzzles on the same day with no server
- A native module in Swift and Kotlin for sound, sharing, cloud save and game services; progress is kept in iCloud or Play Games and merged across devices
