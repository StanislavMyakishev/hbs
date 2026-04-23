import { useMemo, useReducer, type Dispatch } from 'react';

import { geoguessrScore, haversineKm } from './scoring';

export interface LatLng {
  lat: number;
  lng: number;
}

type GeoState =
  | { phase: 'idle'; guess: LatLng | null }
  | {
      phase: 'submitted';
      guess: LatLng;
      distanceKm: number;
      score: number;
    };

export type GeoAction = { type: 'SET_GUESS'; guess: LatLng } | { type: 'SUBMIT' };

function initialState(): GeoState {
  return { phase: 'idle', guess: null };
}

function createGeoReducer(target: LatLng) {
  return function geoReducer(state: GeoState, action: GeoAction): GeoState {
    switch (action.type) {
      case 'SET_GUESS': {
        if (state.phase !== 'idle') {
          return state;
        }
        return { ...state, guess: action.guess };
      }
      case 'SUBMIT': {
        if (state.phase !== 'idle' || !state.guess) {
          return state;
        }
        const distanceKm = haversineKm(state.guess, target);
        const score = geoguessrScore(distanceKm);
        return {
          phase: 'submitted',
          guess: state.guess,
          distanceKm,
          score,
        };
      }
      default: {
        const _never: never = action;
        return _never;
      }
    }
  };
}

export function useGeoGame(target: LatLng): [GeoState, Dispatch<GeoAction>] {
  const reducer = useMemo(() => createGeoReducer(target), [target]);
  return useReducer(reducer, undefined, initialState);
}
