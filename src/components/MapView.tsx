import { MapContainer, TileLayer } from 'react-leaflet';
import VehicleMarker from './VehicleMarker';
import type { VehiclePosition } from '../types';

const PENANG_CENTER: [number, number] = [5.4164, 100.3327];
const DEFAULT_ZOOM = 12;

interface Props {
  vehicles: VehiclePosition[];
  hoveredId: string | null;
  selectedId: string | null;
  onHover: (id: string | null) => void;
}

export default function MapView({ vehicles, hoveredId, selectedId, onHover }: Props) {
  return (
    <MapContainer
      center={PENANG_CENTER}
      zoom={DEFAULT_ZOOM}
      className="map-container"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {vehicles.map((v) => (
        <VehicleMarker
          key={v.id}
          vehicle={v}
          isHighlighted={hoveredId === v.plateNumber}
          isSelected={selectedId === v.plateNumber}
          onHover={onHover}
        />
      ))}
    </MapContainer>
  );
}
