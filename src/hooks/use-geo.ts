"use client";

import { useState, useEffect } from 'react';

interface GeoData {
  country_code: string;
  // Add other fields from ipapi.co as needed
}

export function useGeo() {
  const [geoData, setGeoData] = useState<GeoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchGeoData() {
      try {
        setLoading(true);
        const response = await fetch('https://ipapi.co/json/');
        if (!response.ok) {
          throw new Error('Failed to fetch geolocation data');
        }
        const data: GeoData = await response.json();
        setGeoData(data);
      } catch (e) {
        if (e instanceof Error) {
            setError(e);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchGeoData();
  }, []);

  return { geoData, loading, error };
}
