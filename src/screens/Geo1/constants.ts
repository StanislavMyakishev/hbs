import {
  GEOGUESSR_DEFAULT_CENTER,
  GEOGUESSR_DEFAULT_ZOOM,
} from '../../components/GeoGuessrScreen/mapDefaults';
import { publicUrl } from '../../publicUrl';

/** Approximate coordinates for Fushimi Inari Taisha (main shrine area). */
export const TARGET_FUSHIMI = { lat: 35.0271, lng: 135.7726 };

export const IMAGE_SRC = publicUrl('geo/fushimi-inari.webp');

export const INITIAL_MAP_CENTER: [number, number] = GEOGUESSR_DEFAULT_CENTER;
export const INITIAL_ZOOM = GEOGUESSR_DEFAULT_ZOOM;

export const LOCATION_LABEL = 'Fushimi Inari Taisha — Kyoto';
