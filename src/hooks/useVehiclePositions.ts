import { useState, useEffect, useRef, useCallback } from 'react';
import type { VehiclePosition, FeedStatus } from '../types';
import { fetchVehiclePositions } from '../utils/gtfs';

const POLL_INTERVAL = 15000;

export function useVehiclePositions(): FeedStatus {
  const [vehicles, setVehicles] = useState<VehiclePosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const data = await fetchVehiclePositions();
      setVehicles(data);
      setError(null);
      setLastUpdated(Date.now());
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch vehicle positions';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, POLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData]);

  return { vehicles, loading, error, lastUpdated };
}
