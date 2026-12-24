import useSidebarStore from '../store/useSidebarStore';

// The text size chosen in Settings, for the places players read: the
// archive, popups and Settings. Applied as CSS zoom, since their text is sized
// in rem and would not follow a font size set around it.
const TEXT_ZOOM = { small: 1, medium: 1.15, large: 1.3 };

export function useTextZoom() {
  const textSize = useSidebarStore(state => state.textSize);
  return TEXT_ZOOM[textSize] ?? 1;
}
