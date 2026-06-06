import type { VehiclePosition } from '../types';
import type { MouseEvent } from 'react';

interface Props {
  vehicles: VehiclePosition[];
  hoveredId: string | null;
  selectedId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
}

export default function Sidebar({ vehicles, hoveredId, selectedId, onHover, onSelect }: Props) {
  const handleClick = (plate: string, e: MouseEvent) => {
    e.stopPropagation();
    onSelect(selectedId === plate ? null : plate);
  };

  return (
    <div className="sidebar" onClick={(e) => e.stopPropagation()}>
      <h2>Active Buses</h2>
      <p className="vehicle-count">{vehicles.length} vehicles</p>
      {vehicles.length === 0 ? (
        <p className="empty-msg">No vehicles found.</p>
      ) : (
        <ul className="vehicle-list">
          {vehicles.map((v) => (
            <li
              key={v.id}
              className={`vehicle-item ${hoveredId === v.plateNumber ? 'highlighted' : ''} ${selectedId === v.plateNumber ? 'selected' : ''}`}
              onMouseEnter={() => onHover(v.plateNumber)}
              onMouseLeave={() => onHover(null)}
              onClick={(e) => handleClick(v.plateNumber, e)}
            >
              <span className="vehicle-route">{v.routeId}</span>
              <span className="vehicle-plate">{v.plateNumber}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
