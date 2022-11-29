import { defineStore } from 'pinia';
import { store } from '/@/store';


interface AppState {
  satelliteId: string;
}
export const useDataTransmission = defineStore({
  id: '111',
  state: (): AppState => ({
    satelliteId: '111',
  }),
  getters: {
    getSatelliteId(): number {
      return this.getSatelliteId;
    },
  },
  actions: {
    setSatelliteId(mode: string): void {
      this.satelliteId = mode;
    },
  },
});

// Need to be used outside the setup
export function useDataTransmissionStore() {
  console.log(store, 'store----');
  
  return useDataTransmission(store);
}
