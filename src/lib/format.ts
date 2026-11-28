/** Format a news date stored as `YYYY-MM-DD` or `YYYY-MM`. Calendar dates, so format in UTC. */
export function formatNewsDate(date: string, month: 'long' | 'short' = 'long'): string {
  const hasDay = date.length > 7
  return new Date(hasDay ? date : `${date}-01`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month,
    ...(hasDay && { day: 'numeric' }),
  })
}

/** Gallery thumbnails live next to the originals: `<collection>/thumbs/photo-N.jpg`. */
export function galleryThumb(src: string): string {
  return src.replace(/\/([^/]+)\.[a-z]+$/i, '/thumbs/$1.jpg')
}
