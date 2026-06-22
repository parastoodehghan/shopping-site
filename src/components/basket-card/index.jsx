import React from "react";
import Button from "../button";
import { useDispatch } from "react-redux";
import { decreaseItem, increaseItem } from "../../store/action/shop-action";

function BasketCard({ id, title, imgAlt, imgSrc, caption, count }) {
  const dispatch = useDispatch();
  const increaseHandler = () => {
    dispatch(increaseItem(id));
  };

  const decreaseHandler = () => {
    dispatch(decreaseItem(id));
  };

  return (
    <div
      className="flex flex-col justify-between gap-6 p-5 shadow-sm shadow-gray-300 rounded-md"
      id={id}
    >
      <div className="flex flex-col gap-4">
        <img src={imgSrc} alt={imgAlt} className="w-44 self-center" />

        <h3 className="font-semibold text-lg">{title}</h3>

        <p>{caption}</p>
      </div>

      <div className="grid grid-cols-3 place-items-center">
        <Button type="button" onClick={increaseHandler} title="+" />

        <p className="font-semibold text-xl">{count}</p>

        <Button type="button" onClick={decreaseHandler} title="-" />
      </div>
    </div>
  );
}

export default BasketCard;
