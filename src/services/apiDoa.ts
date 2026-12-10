import type { DoaItem } from '@/types';

const EQURAN_DOA_URL = 'https://equran.id/api/doa';

export async function fetchAllDoa(params?: {
  grup?: string;
  tag?: string;
}): Promise<DoaItem[]> {
  const url = new URL(EQURAN_DOA_URL);
  if (params?.grup) url.searchParams.set('grup', params.grup);
  if (params?.tag) url.searchParams.set('tag', params.tag);

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Gagal memuat kumpulan doa (HTTP ${res.status})`);
  }
  const json = await res.json();
  const list = Array.isArray(json) ? json : (json.data ?? []);
  return list as DoaItem[];
}
