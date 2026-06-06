import { useMemo } from 'react';
import { Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import type { VehiclePosition } from '../types';

function createBusIcon(bearing: number, isHighlighted: boolean, isSelected: boolean) {
  const color = isSelected ? '#f39c12' : isHighlighted ? '#e74c3c' : '#2980b9';
  const size = isSelected ? 16 : isHighlighted ? 14 : 10;

  return L.divIcon({
    className: 'bus-marker',
    html: `<div style="
      width:${size * 2}px;height:${size * 2}px;
      background:${color};border:2px solid #fff;
      border-radius:4px;transform:rotate(${bearing}deg);
      box-shadow:0 1px 4px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
      font-size:8px;color:#fff;font-weight:bold;
      transition:all 0.2s;
    ">🚌</div>`,
    iconSize: [size * 2, size * 2],
    iconAnchor: [size, size],
    popupAnchor: [0, -size - 4],
  });
}

interface Props {
  vehicle: VehiclePosition;
  isHighlighted: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
}

export default function VehicleMarker({ vehicle, isHighlighted, isSelected, onHover }: Props) {
  const icon = useMemo(
    () => createBusIcon(vehicle.bearing, isHighlighted, isSelected),
    [vehicle.bearing, isHighlighted, isSelected],
  );

  return (
    <Marker
      position={[vehicle.lat, vehicle.lng]}
      icon={icon}
      eventHandlers={{
        mouseover: () => onHover(vehicle.plateNumber),
        mouseout: () => onHover(null),
      }}
    >
      <Tooltip direction="top" offset={[0, -12]} permanent={isHighlighted}>
        {vehicle.plateNumber}
      </Tooltip>
      <Popup>
        <div>
          <strong>Route:</strong> {vehicle.routeId}<br />
          <strong>Plate:</strong> {vehicle.plateNumber}<br />
          <strong>Trip:</strong> {vehicle.tripId}<br />
          <strong>Bearing:</strong> {vehicle.bearing}°
        </div>
      </Popup>
    </Marker>
  );
}
