import { compose, createStore } from "redux";
import rootReducer from "./reducer";
import { STORAGESHOPLIST } from "../constant";

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGESHOPLIST);
    return serializedState ? JSON.parse(serializedState) : undefined;
  } catch {
    return undefined;
  }
};

export const saveState = (store) => {
  const serializedState = JSON.stringify(store);
  return localStorage.setItem(STORAGESHOPLIST, serializedState);
};
const persistedState = loadState();
const store = createStore(rootReducer, persistedState, composeEnhancers());
store.subscribe(() => {
  saveState(store.getState());
});

export default store;
