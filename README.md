 # Trending Destinations

Build a **Trending** section for the travel homepage using React and JavaScript (`.jsx`). The section is an image-led carousel that highlights places to explore in Myanmar. Use local sample data for the first release. When backend content is ready, the homepage can supply the same data shape to the carousel.

## What visitors see

- **Section title** — Trending
- **Section description** — Explore featured destinations across Myanmar, from mountain trails to lakeside villages.
- **Each slide** — One large destination photo, a destination title, and a short description.
- **Navigation** — Previous and Next buttons, slide indicators, and touch swipe.

## Layout and slider behavior

| Viewport | Layout |
| --- | --- |
| Desktop | Show one featured slide at a time. Place a wide photo on the left and the title and description on the right. |
| Mobile | Stack the photo above the text. Keep the buttons and indicators below the slide and allow horizontal swiping. |

- Use a consistent image aspect ratio, such as 16:9, and `object-fit: cover` to keep the layout stable. Use locally stored travel photos you have permission to publish.
- Start on the first destination. Previous and Next move one slide at a time. Each indicator takes visitors directly to its slide. Keep the active indicator in sync after a swipe, button click, or key press.
- Stop at the first and last slides, disabling the corresponding arrow. For a single destination, show its card without navigation. For an empty array, hide the section.
- Keep slides stationary until visitors interact. A horizontal track with CSS scroll snap supports swiping and lets React manage the active slide and buttons.
- Use an `h2` for the section title and an `h3` for each destination. Give photos descriptive alt text and buttons accessible names such as “Previous destination” and “Go to slide 2 of 4.”
- Keep controls reachable with Tab and show visible focus styles. Support the Left and Right arrow keys while focus is in the gallery. Keep focus on the control the visitor used and announce the active slide when it settles. Respect reduced-motion preferences when scrolling to a slide.
- If a photo fails to load, show a placeholder of the same size and keep its destination title and description visible.

## Suggested files

| Path | Responsibility |
| --- | --- |
| `src/components/TrendingSection.jsx` | Render the heading, description, carousel, and navigation. Accept destinations through the `items` prop. |
| `src/components/TrendingSection.css` | Apply responsive layout, image sizing, scroll snap, and focus styles. |
| `src/data/trendingDestinations.js` | Hold the sample destination list. |
| `public/images/trending/` | Store the sample photos and an image fallback. |

## Destination data

| Field | Type | Use |
| --- | --- | --- |
| `id` | String | Stable, unique destination ID used as the React key. |
| `title` | String | Destination name shown on the slide. |
| `description` | String | A short description of what visitors can explore. |
| `imageUrl` | String | Local image path now or a full image URL when backend content is available. |
| `imageAlt` | String | A short description of what is visible in the chosen photo. |

Example for `src/data/trendingDestinations.js`. The image paths are placeholders. Add matching photos and update the alt text to describe those photos.

```js
export const trendingDestinations = [
  {
    id: 'kalaw',
    title: 'Kalaw',
    description: 'Follow pine-lined trails and take in views of the Shan hills.',
    imageUrl: '/images/trending/kalaw.webp',
    imageAlt: 'A walking trail through pine trees in the Kalaw hills',
  },
  {
    id: 'bagan',
    title: 'Bagan',
    description: 'Explore the temple plains and watch the evening light settle over the pagodas.',
    imageUrl: '/images/trending/bagan.webp',
    imageAlt: 'Brick temples rising above the Bagan plains at sunset',
  },
  {
    id: 'inle-lake',
    title: 'Inle Lake',
    description: 'Take a boat through floating gardens and past villages built on stilts.',
    imageUrl: '/images/trending/inle-lake.webp',
    imageAlt: 'Wooden houses on stilts beside a boat on Inle Lake',
  },
  {
    id: 'hpaan',
    title: 'Hpa-An',
    description: 'Discover limestone caves and mountain views around the town.',
    imageUrl: '/images/trending/hpaan.webp',
    imageAlt: 'Limestone peaks above green fields in Hpa-An',
  },
];
```

Mount the section in the homepage. This example assumes `HomePage.jsx` lives in `src/pages/`.

```jsx
import TrendingSection from '../components/TrendingSection.jsx';
import { trendingDestinations } from '../data/trendingDestinations.js';

export default function HomePage() {
  return <TrendingSection items={trendingDestinations} />;
}
```

## Connect backend content later

Keep data loading in the homepage or its data layer. Once the backend is ready, map its response to the five fields above and pass the resulting array into the same `items` prop. Render the array in the order provided so destination order can be managed with the content. Keep the active destination by `id` when the list changes and return to the first available slide if that destination is removed.

## Acceptance checklist

- [x] The homepage displays **Trending**, the section description, and a photo, title, and description for each sample destination.
- [x] Previous, Next, indicators, arrow keys, and touch swipe all navigate correctly and stay in sync.
- [x] The layout works on phones and desktops without horizontal overflow outside the carousel.
- [x] Keyboard focus is visible, controls have accessible names, and reduced-motion preferences are respected.
- [x] Empty lists, a single destination, updated lists, and failed images display as described above.
- [x] The first release runs entirely from local data and photos.

## Implementation summary

- **Component (`src/components/TrendingSection.jsx`)**:
  - Renders the `h2` **Trending** heading and section description inside a one-time `motion/react` stagger/blur-in reveal (`useReducedMotion()` disables blur, spring, and stagger when reduced motion is enabled).
  - Uses a horizontal CSS scroll-snap track (`TrendingSection.css`) for touch swiping, syncing active slide state and `aria-live="polite"` announcements (`Slide N of M: Title`) when scrolling settles.
  - Supports Previous/Next navigation (`aria-disabled` at ends to preserve keyboard focus), indicator pills with `>= 24px` hit targets, Left/Right arrow keys, `id`-based active slide retention when `items` changes, single-item and empty-array states, and an inline-SVG placeholder if an image fails to load.
- **Styling (`src/components/TrendingSection.css`, `src/index.css`)**:
  - Uses Tailwind CSS utilities paired with scoped `.trending-section` CSS for `scroll-snap-type: x mandatory`, `scroll-snap-stop: always`, hidden scrollbars, and `3px solid #92400e` `:focus-visible` outlines.
  - Styled in the warm Myanmar travel palette (`#faf7f2` background, `#1c1917` headings, `#57534e` body text, `#b45309` / `#92400e` amber accents).
- **Data & Local Assets (`src/data/trendingDestinations.js`, `public/images/trending/`, `src/pages/HomePage.jsx`)**:
  - Mounted `<TrendingSection items={trendingDestinations} />` in `src/pages/HomePage.jsx` (rendered by `src/App.jsx`).
  - Configured local sample destinations (`kalaw`, `bagan`, `inle-lake`, `hpaan`) backed by local photos (`kalaw.jpg`, `bagan.jpg`, `inle-lake.jpg`, `hpaan.jpg`) and `fallback.jpg` in `public/images/trending/`.
- **Verification**:
  - `npm run build` and `npm run lint` both pass with 0 errors.
