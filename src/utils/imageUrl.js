// Every image is in src/assets/images. Documents and the timeline name theirs
// in text, as ./assets/<file>, so they are looked up here by file name and
// given the built file, which changes name whenever the image is edited.
const IMAGES = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/images/*.{png,jpg,jpeg,svg,webp}', {
      eager: true,
      query: '?url',
      import: 'default',
    })
  ).map(([path, url]) => [path.split('/').pop(), url])
);

export function imageUrl(src) {
  if (typeof src !== 'string' || !src.startsWith('./assets/')) return src;
  const url = IMAGES[src.slice('./assets/'.length)];
  if (!url && import.meta.env.DEV) {
    console.warn(`No image named ${src} in src/assets/images`);
  }
  return url ?? src;
}
