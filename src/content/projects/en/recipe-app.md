---
title: Recipe App
summary: A full stack web app built on TheMealDB API for discovering recipes by category, cuisine and ingredient, and saving favourites.
role: Personal project
start: '2025'
end: '2025'
stack: [React, TypeScript, Vite, Node.js, Express, Prisma, PostgreSQL, Docker]
sourceUrl: https://github.com/temurtas17/Recipe-App
order: 5
---

## Overview

A web app for discovering recipes by category, cuisine (region) or the ingredients you have on hand. Recipe data comes from the open [TheMealDB](https://www.themealdb.com/) API, while each user’s favourites live in the app’s own database.

## Architecture

- **Front end:** React, TypeScript and Vite, with React Router for navigation.
- **Back end:** An Express API that wraps all TheMealDB calls in one place and handles favourites.
- **Database:** PostgreSQL with Prisma ORM as the data layer.
- **Running it:** Front end, back end and database start together with a single Docker Compose command.

## Features

- Browse recipes by category, cuisine and ingredient
- Recipe details (ingredients and instructions) in a modal
- Add and remove favourite recipes
