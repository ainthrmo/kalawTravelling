# Myanmar Destinations

A travel homepage section that showcases trending places to explore in Myanmar,
built as an image-led carousel with React and Vite.

## Features
- Trending carousel with Previous/Next buttons, slide indicators and touch swipe
- Keyboard support (Left/Right arrows) and screen reader announcements
- Responsive layout: wide photo beside the text on desktop, stacked on mobile
- Respects reduced-motion preferences
- Fallback placeholder when a photo fails to load
- Handles empty lists, a single destination and updated lists

## Tech stack
React, Vite, Tailwind CSS, motion

## Getting started
npm install
npm run dev       # start the dev server
npm run build     # production build
npm run lint      # lint the code

## Project structure
src/
  components/TrendingSection.jsx   carousel component
  components/TrendingSection.css   scroll snap and focus styles
  data/trendingDestinations.js     sample destinations
  pages/HomePage.jsx               mounts the section
public/images/trending/            local photos and fallback

## Destination data
| Field | Type | Description |
| --- | --- | --- |
| id | string | Unique ID, used as the React key |
| title | string | Destination name |
| description | string | Short description |
| imageUrl | string | Local path or full image URL |
| imageAlt | string | Describes what is visible in the photo |

Pass an array of this shape to `<TrendingSection items={...} />`. When backend
content is ready, map the response to these fields and keep the same prop.

## Photo credits
- Kalaw: <author, source, license>
- Bagan: <author, source, license>
- Inle Lake: <author, source, license>
- Hpa-An: <author, source, license>

## Assignment
The original task is in TASK.md.