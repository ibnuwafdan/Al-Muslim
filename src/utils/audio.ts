export interface AdzanVoiceOption {
  id: string;
  label: string;
  origin: string;
  url: string;
}

export const ADZAN_VOICES: AdzanVoiceOption[] = [
  {
    id: 'makkah',
    label: 'Makkah Al-Mukarramah (Masjidil Haram)',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
  },
  {
    id: 'madinah',
    label: 'Madinah Al-Munawwarah (Masjid Nabawi)',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
  },
  {
    id: 'alaqsa',
    label: 'Masjid Al-Aqsa',
    origin: 'Palestina',
    url: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
  },
  {
    id: 'alafasy',
    label: 'Syaikh Misyari Rasyid Al-Afasy',
    origin: 'Kuwait',
    url: 'https://www.islamcan.com/audio/adhan/azan6.mp3',
  },
  {
    id: 'abdulbasit',
    label: 'Syaikh Abdul Basit Abdus Samad',
    origin: 'Mesir',
    url: 'https://www.islamcan.com/audio/adhan/azan11.mp3',
  },
  {
    id: 'qatami',
    label: 'Syaikh Nasser Al-Qatami',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan12.mp3',
  },
  {
    id: 'cairo',
    label: 'Adzan Kairo (Gaya Mesir Klasik)',
    origin: 'Mesir',
    url: 'https://www.islamcan.com/audio/adhan/azan15.mp3',
  },
  {
    id: 'istanbul',
    label: 'Adzan Istanbul (Gaya Turki)',
    origin: 'Turki',
    url: 'https://www.islamcan.com/audio/adhan/azan20.mp3',
  },
  {
    id: 'aliamulla',
    label: 'Syaikh Ali Ahmad Mulla (Muadzin Haram)',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan4.mp3',
  },
  {
    id: 'fajrmakkah',
    label: 'Adzan Subuh Makkah (Fajr)',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan5.mp3',
  },
  {
    id: 'bosnia',
    label: 'Adzan Sarajevo (Gaya Eropa)',
    origin: 'Bosnia',
    url: 'https://www.islamcan.com/audio/adhan/azan7.mp3',
  },
  {
    id: 'luhaidan',
    label: 'Syaikh Muhammad Al-Luhaidan',
    origin: 'Arab Saudi',
    url: 'https://www.islamcan.com/audio/adhan/azan8.mp3',
  },
];

let activeAudio: HTMLAudioElement | null = null;
let audioCtx: AudioContext | null = null;

/**
 * Membuka kunci izin autoplay audio browser saat pengguna menekan tombol pengingat adzan.
 */
export function unlockAudioPlayback(): void {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(0);
      osc.stop(0.05);
      setTimeout(() => ctx.close().catch(() => {}), 200);
    }
  } catch {
    // Ignore unlock errors
  }
}

function playSynthesizedAdzanChime(): void {
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return;

  if (audioCtx) {
    audioCtx.close().catch(() => {});
  }
  audioCtx = new AudioContextClass();

  const notes = [293.66, 311.13, 369.99, 392.0, 440.0];
  const now = audioCtx.currentTime;

  notes.forEach((freq, idx) => {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.45);

    gain.gain.setValueAtTime(0.001, now + idx * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.45 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.45 + 0.65);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + idx * 0.45);
    osc.stop(now + idx * 0.45 + 0.7);
  });
}

export async function playAdzanSound(
  voiceId: string = 'makkah',
  onEnded?: () => void,
  loop: boolean = false
): Promise<void> {
  stopAdzanSound();
  const voice = ADZAN_VOICES.find((v) => v.id === voiceId) ?? ADZAN_VOICES[0];

  const playFromUrl = (url: string, allowOfflineFallback: boolean) => {
    const audio = new Audio(url);
    audio.volume = 1.0;
    audio.loop = loop;
    activeAudio = audio;
    audio.onended = () => {
      if (!loop) {
        activeAudio = null;
        onEnded?.();
      }
    };
    audio.onerror = () => {
      activeAudio = null;
      if (allowOfflineFallback) {
        playFromUrl('/audio/adzan_makkah.mp3', false);
      } else {
        playSynthesizedAdzanChime();
        if (!loop) setTimeout(() => onEnded?.(), 2800);
      }
    };
    return audio.play();
  };

  try {
    await playFromUrl(voice.url, true);
  } catch {
    try {
      await playFromUrl('/audio/adzan_makkah.mp3', false);
    } catch {
      activeAudio = null;
      playSynthesizedAdzanChime();
      if (!loop) setTimeout(() => onEnded?.(), 2800);
    }
  }
}

export function stopAdzanSound(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
}
