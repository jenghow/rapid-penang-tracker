export interface VehiclePosition {
  id: string;
  routeId: string;
  tripId: string;
  plateNumber: string;
  lat: number;
  lng: number;
  bearing: number;
  timestamp: number;
}

export interface FeedStatus {
  vehicles: VehiclePosition[];
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}
