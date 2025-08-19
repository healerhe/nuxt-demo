/// <reference path="./stores/user.d.ts" />

import type { PiniaPluginContext } from 'pinia';
import { UserStorePluginContext } from './stores/user';

export type StorePlugin = (ctx: PiniaPluginContext) => void;

export type StorePluginContext =
  | UserStorePluginContext
