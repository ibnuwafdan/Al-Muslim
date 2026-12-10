import { useCallback, useState } from 'react';

export interface GeoCoords {
  latitude: number;
  longitude: number;
}

export function useGeolocation() {
  const [coords, setCoords] = useState<GeoCoords | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestLocation = useCallback((): Promise<GeoCoords | null> => {
    return new Promise((resolve) => {
      if (!('geolocation' in navigator)) {
        setError('Browser Anda tidak mendukung Geolocation.');
        resolve(null);
        return;
      }

      setLoading(true);
      setError(null);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const next = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setCoords(next);
          setLoading(false);
          resolve(next);
        },
        (err) => {
          let message = 'Gagal mendapatkan lokasi GPS.';
          if (err.code === err.PERMISSION_DENIED) {
            message = 'Izin lokasi ditolak. Aktifkan izin lokasi pada browser Anda.';
          } else if (err.code === err.TIMEOUT) {
            message = 'Permintaan lokasi melebihi batas waktu.';
          }
          setError(message);
          setLoading(false);
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }, []);

  return { coords, loading, error, requestLocation };
}
