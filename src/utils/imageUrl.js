import { useLocaleStore } from '../store/useLocaleStore';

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

// A picture with writing on it can have a Chinese version beside it, named
// with -zh before the extension (yongancoupon-zh.png): in Chinese it is shown
// instead, once the file is there.
const inChinese = name => name.replace(/(\.\w+)$/, '-zh$1');

export function imageUrl(src) {
  if (typeof src !== 'string' || !src.startsWith('./assets/')) return src;
  const name = src.slice('./assets/'.length);
  const zh = useLocaleStore.getState().locale === 'zh-TW';
  const url = (zh && IMAGES[inChinese(name)]) || IMAGES[name];
  if (!url && import.meta.env.DEV) {
    console.warn(`No image named ${src} in src/assets/images`);
  }
  return url ?? src;
}
