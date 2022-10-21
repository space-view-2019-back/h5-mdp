import { defineStore } from 'pinia';
import { store } from '/@/store';


interface AppState {
  satelliteId?: number;
}
export const useDataTransmission = defineStore({
  id: 'app11111111111111',
  state: (): AppState => ({
    satelliteId: 111,
  }),
  getters: {
    getSatelliteId(): number {
      return this.getSatelliteId;
    },
  },
  actions: {
    setSatelliteId(mode: number): void {
      this.satelliteId = mode;
    },
  },
});

// Need to be used outside the setup
export function useDataTransmissionStore() {
  console.log(store, 'store----');
  
  return useDataTransmission(store);
}
