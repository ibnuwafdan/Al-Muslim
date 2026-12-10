import type { AyahItem, SurahDetail, SurahSummary, TafsirDetail } from '@/types';

const EQURAN_BASE = 'https://equran.id/api/v2';

export interface QariOption {
  id: string;
  name: string;
  origin: string;
  everyayahFolder?: string;
}

export const QARI_OPTIONS: QariOption[] = [
  { id: '05', name: 'Syaikh Misyari Rasyid Al-Afasy', origin: 'Kuwait' },
  { id: '03', name: 'Syaikh Abdurrahman As-Sudais', origin: 'Makkah' },
  { id: '01', name: 'Syaikh Abdullah Al-Juhany', origin: 'Makkah' },
  { id: '02', name: 'Syaikh Abdul Muhsin Al-Qasim', origin: 'Madinah' },
  { id: '04', name: 'Syaikh Ibrahim Al-Dossari', origin: 'Arab Saudi' },
  {
    id: 'maher',
    name: 'Syaikh Maher Al-Muaiqly',
    origin: 'Makkah',
    everyayahFolder: 'MaherAlMuaiqly128kbps',
  },
  {
    id: 'yasser',
    name: 'Syaikh Yasser Al-Dosari',
    origin: 'Makkah',
    everyayahFolder: 'Yasser_Ad-Dussary_128kbps',
  },
  {
    id: 'shuraym',
    name: "Syaikh Sa'ud Asy-Syuraim",
    origin: 'Makkah',
    everyayahFolder: 'Saood_ash-Shuraym_128kbps',
  },
  {
    id: 'abdulbasit',
    name: 'Syaikh Abdul Basit Abdus Samad',
    origin: 'Mesir',
    everyayahFolder: 'Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'husary',
    name: 'Syaikh Mahmud Khalil Al-Husary',
    origin: 'Mesir',
    everyayahFolder: 'Husary_128kbps',
  },
  {
    id: 'minshawy',
    name: 'Syaikh Muhammad Siddiq Al-Minshawi',
    origin: 'Mesir',
    everyayahFolder: 'Minshawy_Murattal_128kbps',
  },
  {
    id: 'ghamidi',
    name: "Syaikh Sa'ad Al-Ghamidi",
    origin: 'Madinah',
    everyayahFolder: 'Ghamadi_40kbps',
  },
];

export function getAyahAudioUrl(
  ayah: AyahItem,
  surahNumber: number,
  qariId: string
): string | undefined {
  const qari = QARI_OPTIONS.find((q) => q.id === qariId);
  if (qari?.everyayahFolder) {
    const s = String(surahNumber).padStart(3, '0');
    const a = String(ayah.nomorAyat).padStart(3, '0');
    return `https://everyayah.com/data/${qari.everyayahFolder}/${s}${a}.mp3`;
  }
  return ayah.audio[qariId] || Object.values(ayah.audio ?? {})[0];
}

export async function fetchAllSurahs(): Promise<SurahSummary[]> {
  const res = await fetch(`${EQURAN_BASE}/surat`);
  if (!res.ok) {
    throw new Error(`Gagal memuat daftar surat (HTTP ${res.status})`);
  }
  const json = await res.json();
  return json.data as SurahSummary[];
}

export async function fetchSurahDetail(nomor: number): Promise<SurahDetail> {
  const res = await fetch(`${EQURAN_BASE}/surat/${nomor}`);
  if (!res.ok) {
    throw new Error(`Gagal memuat surat ke-${nomor} (HTTP ${res.status})`);
  }
  const json = await res.json();
  return json.data as SurahDetail;
}

export async function fetchSurahTafsir(nomor: number): Promise<TafsirDetail> {
  const res = await fetch(`${EQURAN_BASE}/tafsir/${nomor}`);
  if (!res.ok) {
    throw new Error(`Gagal memuat tafsir surat ke-${nomor} (HTTP ${res.status})`);
  }
  const json = await res.json();
  return json.data as TafsirDetail;
}
