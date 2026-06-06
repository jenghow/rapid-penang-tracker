import protobuf from 'protobufjs';
import type { VehiclePosition } from '../types';

const API_URL =
  'https://api.data.gov.my/gtfs-realtime/vehicle-position/prasarana/?category=rapid-bus-penang';

let FeedMessage: protobuf.Type | null = null;

async function getFeedMessageType(): Promise<protobuf.Type> {
  if (FeedMessage) return FeedMessage;
  const root = await protobuf.load('/gtfs-realtime.proto');
  FeedMessage = root.lookupType('transit_realtime.FeedMessage');
  return FeedMessage;
}

export async function fetchVehiclePositions(): Promise<VehiclePosition[]> {
  const [response, type] = await Promise.all([
    fetch(API_URL),
    getFeedMessageType(),
  ]);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  const decoded = type.decode(bytes);
  const feed = type.toObject(decoded, {
    longs: Number,
    enums: String,
    defaults: false,
    arrays: true,
    objects: true,
  });

  const vehicles: VehiclePosition[] = [];

  const entityList: unknown[] = feed.entity ?? [];
  for (const item of entityList) {
    const entity = item as Record<string, unknown>;
    const v = entity.vehicle as Record<string, unknown> | undefined;
    if (!v) continue;

    const position = v.position as Record<string, unknown> | undefined;
    const lat = position?.latitude as number | undefined;
    const lng = position?.longitude as number | undefined;
    if (lat == null || lng == null) continue;

    const trip = v.trip as Record<string, unknown> | undefined;
    const veh = v.vehicle as Record<string, unknown> | undefined;

    vehicles.push({
      id: String(entity.id ?? ''),
      routeId: String(trip?.routeId ?? 'unknown'),
      tripId: String(trip?.tripId ?? 'unknown'),
      plateNumber: String(
        veh?.licensePlate ?? veh?.label ?? 'unknown',
      ),
      lat,
      lng,
      bearing: (position?.bearing as number) ?? 0,
      timestamp: Number(v.timestamp ?? 0),
    });
  }

  return vehicles;
}
