import { useState, useEffect } from 'react';

interface Geolocation {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export const useGeolocation = (): Geolocation => {
  const [location, setLocation] = useState<Geolocation>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({ ...location, error: 'Geolocation is not supported' });
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setLocation({ latitude, longitude, error: null });
    };

    const handleError = (error: GeolocationPositionError) => {
      setLocation({ ...location, error: error.message });
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return location;
};