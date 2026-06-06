import { useMemo } from 'react';
import type { VehiclePosition } from '../types';

interface Props {
  vehicles: VehiclePosition[];
  filter: string;
  onChange: (value: string) => void;
}

export default function RouteFilter({ vehicles, filter, onChange }: Props) {
  const uniqueRoutes = useMemo(() => {
    const routes = new Set(vehicles.map((v) => v.routeId));
    return Array.from(routes).sort();
  }, [vehicles]);

  return (
    <div className="route-filter">
      <label htmlFor="route-filter">Filter by route:</label>
      <div className="filter-row">
        <input
          id="route-filter"
          type="text"
          placeholder="e.g. 101, 201, CT13..."
          value={filter}
          onChange={(e) => onChange(e.target.value)}
          list="route-suggestions"
        />
        {filter && (
          <button
            className="clear-btn"
            onClick={() => onChange('')}
            title="Clear filter"
          >
            ✕
          </button>
        )}
      </div>
      <datalist id="route-suggestions">
        {uniqueRoutes.map((r) => (
          <option key={r} value={r} />
        ))}
      </datalist>
    </div>
  );
}
