import { combineReducers } from "redux";
import shopReducer from "./shop-reducer";

const rootReducer = combineReducers({
  shopList: shopReducer,
});

export default rootReducer;
