// The home page's screenshot slideshow (src/components/ShotCarousel.astro).
// The pictures' own titles and captions are in screenshots.ts.
export default {
  /** The slideshow's accessible name. */
  label: "Editora screenshots",
  /** A slide's accessible name. {n}: its number, {total}: how many, {title}: the picture's title. */
  slide: "{n} of {total}: {title}",
  /** Tooltip on the picture. */
  viewFull: "View full size",
  previous: "Previous screenshot",
  next: "Next screenshot",
  /** Shown over the picture on hover. */
  hint: "Click to enlarge",
  /** The accessible name of the row of tabs naming each picture. */
  tabs: "Pick a screenshot",
  /** The play/pause button's accessible name. */
  pause: "Pause the slideshow",
  play: "Play the slideshow",
  /** {count}: the number of pictures in the gallery. */
  browseAll: "Browse all {count} screenshots →",
};
