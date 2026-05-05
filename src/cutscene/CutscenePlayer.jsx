import { useSceneStore } from '../store/useSceneStore';
import IntroScene from './IntroScene';

export default function CutscenePlayer() {
  const { cutscene } = useSceneStore();
  if (!cutscene) return null;
  if (cutscene === 'intro') return <IntroScene />;
}
