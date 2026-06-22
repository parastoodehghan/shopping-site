import { ADDITEM, INCREASEITEM, DECREASEITEM } from "../action/shop-action";

const initialState = [];

const shopReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADDITEM: {
      const findingItem = state.find((item) => item.id === action.payload.id);

      if (findingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      }

      return [{ ...action.payload, count: 1 }, ...state];
    }

    case INCREASEITEM:
      return state.map((item) =>
        item.id === action.payload ? { ...item, count: item.count + 1 } : item
      );

    case DECREASEITEM:
      return state
        .map((item) =>
          item.id === action.payload ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0);

    default:
      return state;
  }
};

export default shopReducer;
