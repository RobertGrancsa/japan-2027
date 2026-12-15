import { DESTINATIONS_WEST } from './destinationsWest';
import { DESTINATIONS_EAST } from './destinationsEast';
import type { Destination } from '../types';

export const DESTINATIONS: Destination[] = [
  ...DESTINATIONS_WEST,
  ...DESTINATIONS_EAST,
];

export const getDestinationById = (id: string | undefined): Destination | undefined =>
  DESTINATIONS.find((d) => d.id === id);
