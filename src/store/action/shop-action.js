export const ADDITEM = "ADDITEM";
export const INCREASEITEM = "INCREASEITEM";
export const DECREASEITEM = "DECREASEITEM";

export const addItem = (item) => ({
  type: ADDITEM,
  payload: item,
});

export const increaseItem = (id) => ({
  type: INCREASEITEM,
  payload: id,
});

export const decreaseItem = (id) => ({
  type: DECREASEITEM,
  payload: id,
});
