import { createStore, applyMiddleware } from 'redux';
import { persistMiddleware } from './persistMiddleware';
import taskReducer from './reducers';

const store = createStore(
  taskReducer,
  applyMiddleware(persistMiddleware)
);

export default store;