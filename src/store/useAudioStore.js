import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import { Howl } from 'howler';

// Streamed through an audio element (html5) rather than decoded whole: the
// track is over an hour long, and decoding it takes about 1.4 GB of memory,
// enough to freeze an iPad.
const bgSound = new Howl({
  src: ['./assets/bg.mp3'],
  html5: true,
  // Only the start of the file until it plays, so it does not compete with
  // the images for the connection.
  preload: 'metadata',
  loop: true,
  volume: 0.3,
});

// musicMuted is whether the music is silent right now. musicOff is the
// player's own choice in Settings: only that and the volume are saved, so the
// silence of the ending is not mistaken for the player turning the music off.
export const useAudioStore = create(
  persist(
    (set, get) => {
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
        musicOff: false,
        bgPlaying: false,

        setMusicVolume: musicVolume => {
          set({ musicVolume, musicMuted: false, musicOff: false });
          applyAudioState();
        },

        toggleMusicMuted: () => {
          const musicMuted = !get().musicMuted;
          set({ musicMuted, musicOff: musicMuted });
          applyAudioState();
        },

        // Starts the music, unless the player has turned it off.
        playBGM: () => {
          if (get().musicOff) return;
          set({ musicMuted: false });
          applyAudioState();
        },

        stopBGM: () => {
          set({ musicMuted: true });
          applyAudioState();
        },
      };
    },
    {
      name: 'audio-storage',
      storage: safeStorage,
      partialize: ({ musicVolume, musicOff }) => ({ musicVolume, musicOff }),
    }
  )
);

// Wire Howler events to store state once, at module load.
bgSound.on('play', () => useAudioStore.setState({ bgPlaying: true }));
bgSound.on('pause', () => useAudioStore.setState({ bgPlaying: false }));
bgSound.on('stop', () => useAudioStore.setState({ bgPlaying: false }));
bgSound.on('end', () => useAudioStore.setState({ bgPlaying: false }));
