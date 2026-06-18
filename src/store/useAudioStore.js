import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Howl } from 'howler';

export const useAudioStore = create(
  persist(
    (set, get) => ({
      musicVolume: 80,
      musicMuted: false,
      sfxVolume: 80,
      sfxMuted: false,
      bgSound: new Howl({
        src: ['src/assets/bg.mp3'],
        loop: true,
        volume: 0.3,
      }),
      sfx: {
        click: new Howl({ src: ['src/assets/click.mp3'] }),
        success: new Howl({ src: ['/sounds/success.mp3'] }),
      },
      setMusicVolume: musicVolume => {
        const bgSound = get().bgSound;
        if (bgSound) {
          bgSound.volume((musicVolume / 100) * (get().musicMuted ? 0 : 1));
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
          }
        }
        set({ musicMuted: nextMuted });
      },
      setSfxVolume: sfxVolume => {
        const sounds = get().sfx;
        Object.values(sounds).forEach(sound => {
          if (sound) sound.volume(sfxVolume / 100);
        });
        set({ sfxVolume });
      },
      toggleSfxMuted: () => {
        const nextMuted = !get().sfxMuted;
        const sounds = get().sfx;
        Object.values(sounds).forEach(sound => {
          if (sound) sound.mute(nextMuted);
        });
        set({ sfxMuted: nextMuted });
      },
      playBGM: () => {
        const bgSound = get().bgSound;
        if (bgSound && !get().musicMuted) {
          bgSound.volume(get().musicVolume / 100);
          bgSound.play();
        }
      },
      playSFX: name => {
        const sound = get().sfx[name];
        if (sound && !get().sfxMuted) {
          sound.volume(get().sfxVolume / 100);
          sound.play();
        }
      },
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
);
