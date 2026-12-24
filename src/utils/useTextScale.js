import useSidebarStore from '../store/useSidebarStore';

// The text size chosen in Settings, as a font size scale for the archive
// and Settings. Their text is sized in em,
// so it all follows the scale set on the box around it.
const TEXT_SCALE = { small: 1, medium: 1.15, large: 1.3 };

export function useTextScale() {
  const textSize = useSidebarStore(state => state.textSize);
  return `${TEXT_SCALE[textSize] ?? 1}em`;
}
