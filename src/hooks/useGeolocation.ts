import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export const useGeolocation = () => {
  const [position, setPosition] = useState<GeolocationState>({ latitude: null, longitude: null, error: null });

  useEffect(() => {
    if (!navigator.geolocation) {
      setPosition((prev) => ({ ...prev, error: 'Geolocation is not supported by your browser' }));
      return;
    }

    const success = (pos: GeolocationPosition) => {
      setPosition({ latitude: pos.coords.latitude, longitude: pos.coords.longitude, error: null });
    };

    const error = () => {
      setPosition((prev) => ({ ...prev, error: 'Unable to retrieve your location' }));
    };

    navigator.geolocation.getCurrentPosition(success, error);
  }, []);

  return position;
};