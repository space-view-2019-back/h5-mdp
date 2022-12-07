import { defineStore } from 'pinia';
import { store } from '/@/store';

interface AppState {
  satelliteId: string;
  settingCheck: boolean;
}
export const useDataTransmission = defineStore({
  id: '111',
  state: (): AppState => ({
    satelliteId: '111',
    settingCheck: true,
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
    setSettingCheck(check: boolean): void {
      this.settingCheck = check;
    },
  },
});

// Need to be used outside the setup
export function useDataTransmissionStore() {
  return useDataTransmission(store);
}
