import type { PiniaPluginContext, StoreDefinition, StoreOnActionListenerContext } from 'pinia';
import { AccountResponse } from '../api/account';

export type StoreName = 'user';

export type UserStorePluginContext = PiniaPluginContext<StoreName, UserStoreState, UserStoreGetters, UserStoreActions>;

export type UserStoreOnActionListenerContext = StoreOnActionListenerContext<
  StoreName,
  UserStoreState,
  UserStoreGetters,
  UserStoreActions
>;

export type UserStoreDefinition = StoreDefinition<StoreName, UserStoreState, UserStoreGetters, UserStoreActions>;

export type UserStoreContext = ReturnType<UserStoreDefinition>;

export type UserStoreState = AccountResponse;

export interface UserStoreActions {
  setUser: (this: UserStoreContext, userInfo: Partial<UserStoreState>) => void;
}

export type UserStoreGetters = {
  user: (state: UserStoreState) => UserStoreState;
};
