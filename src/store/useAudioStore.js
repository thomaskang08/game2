import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Howl } from 'howler';

export const useAudioStore = create(
    (set, get) => ({
      musicVolume: 80,
      musicMuted: true,
      sfxVolume: 80,
      sfxMuted: false,
      bgSound: new Howl({
        src: ['./assets/bg.mp3'],
        loop: true,
        volume: 0.3,
      }),
      setMusicVolume: musicVolume => {
        const bgSound = get().bgSound;
        if (bgSound) {
          set({ musicMuted: false });
          bgSound.volume(musicVolume / 100);
          bgSound.play();
        }
        set({ musicVolume });
      },
      toggleMusicMuted: () => {
        const nextMuted = !get().musicMuted;
        const bgSound = get().bgSound;
        if (bgSound) {
          bgSound.mute(nextMuted);
          if (!nextMuted) {
            bgSound.volume(get().musicVolume / 100);
            bgSound.play();
          }
        }
        set({ musicMuted: nextMuted });
      },
      playBGM: () => {
        const bgSound = get().bgSound;
        if (bgSound) {
          set({ musicMuted: false });
          bgSound.volume(get().musicVolume / 100);
          bgSound.play();
        }
      }
    }),
    {
      name: 'audio-storage',
      partialize: state => ({
        musicVolume: state.musicVolume,
        musicMuted: state.musicMuted,
        sfxVolume: state.sfxVolume,
        sfxMuted: state.sfxMuted,
      }),
    }
  )
;
