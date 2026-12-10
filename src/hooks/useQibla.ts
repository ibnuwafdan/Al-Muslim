import { useEffect, useState } from 'react';
import { useGeolocation } from './useGeolocation';
import { calculateQiblaBearing, getCompassDirectionLabel } from '@/utils/qibla';

interface DeviceOrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationStatic {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function useQibla() {
  const { coords, loading: geoLoading, error: geoError, requestLocation } = useGeolocation();
  const [heading, setHeading] = useState<number | null>(null);
  const [compassActive, setCompassActive] = useState(false);

  const qiblaBearing = coords
    ? calculateQiblaBearing(coords.latitude, coords.longitude)
    : null;

  const directionLabel =
    qiblaBearing !== null ? getCompassDirectionLabel(qiblaBearing) : null;

  const needsIOSPermission =
    typeof DeviceOrientationEvent !== 'undefined' &&
    typeof (DeviceOrientationEvent as unknown as DeviceOrientationStatic).requestPermission ===
      'function';

  useEffect(() => {
    if (needsIOSPermission && !compassActive) return;

    const handleOrientation = (event: Event) => {
      const e = event as DeviceOrientationEventWithWebkit;
      if (typeof e.webkitCompassHeading === 'number') {
        setHeading(e.webkitCompassHeading);
        setCompassActive(true);
      } else if (typeof e.alpha === 'number') {
        setHeading((360 - e.alpha) % 360);
        setCompassActive(true);
      }
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [compassActive, needsIOSPermission]);

  const requestCompassPermission = async () => {
    const req = (DeviceOrientationEvent as unknown as DeviceOrientationStatic).requestPermission;
    if (typeof req === 'function') {
      try {
        const res = await req();
        if (res === 'granted') {
          setCompassActive(true);
        }
      } catch {
        // Ignore permission denial
      }
    }
  };

  // Relative angle to rotate the Qibla needle on screen
  const needleRotation =
    qiblaBearing !== null
      ? heading !== null
        ? (qiblaBearing - heading + 360) % 360
        : qiblaBearing
      : 0;

  return {
    coords,
    geoLoading,
    geoError,
    requestLocation,
    qiblaBearing,
    directionLabel,
    heading,
    compassActive,
    needsIOSPermission,
    requestCompassPermission,
    needleRotation,
  };
}
