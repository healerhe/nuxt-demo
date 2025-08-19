import type { UserStoreState, UserStoreGetters, UserStoreActions } from '../types/stores/user';
import { defineStore } from 'pinia';

export const useUserStore = defineStore<'user', UserStoreState, UserStoreGetters, UserStoreActions>('user', {
  state: () => ({
    nickname: 'test',
    name: 'test'
  }),
  getters: {
    user(state) {
      return state;
    }
  },
  actions: {
    setUser(userInfo) {
      this.$patch(userInfo);
    }
  }
});
