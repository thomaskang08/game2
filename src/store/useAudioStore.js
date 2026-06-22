import { create } from 'zustand';
import { Howl } from 'howler';

const bgSound = new Howl({
  src: ['./assets/bg.mp3'],
  loop: true,
  volume: 0.3,
});

export const useAudioStore = create((set, get) => {
  const applyAudioState = () => {
    const { musicVolume, musicMuted } = get();

    bgSound.volume(musicVolume / 100);

    if (musicMuted) {
      if (bgSound.playing()) bgSound.pause();
    } else {
      if (!bgSound.playing()) bgSound.play();
    }
  };

  return {
    musicVolume: 30,
    musicMuted: true,
    bgPlaying: false,

    setMusicVolume: (musicVolume) => {
      set({ musicVolume, musicMuted: false });
      applyAudioState();
    },

    toggleMusicMuted: () => {
      set((state) => ({ musicMuted: !state.musicMuted }));
      applyAudioState();
    },

    playBGM: () => {
      set({ musicMuted: false });
      applyAudioState();
    },
  };
});

// Wire Howler events to store state once, at module load.
bgSound.on('play', () => useAudioStore.setState({ bgPlaying: true }));
bgSound.on('pause', () => useAudioStore.setState({ bgPlaying: false }));
bgSound.on('stop', () => useAudioStore.setState({ bgPlaying: false }));
bgSound.on('end', () => useAudioStore.setState({ bgPlaying: false }));