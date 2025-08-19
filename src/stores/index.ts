import { createPinia } from 'pinia';
import PiniaLogger from './plugins/logger-subscriber';

const pinia = createPinia();

if (process.env.NODE_ENV === 'development') {
  pinia.use(PiniaLogger());
}

export default pinia;
