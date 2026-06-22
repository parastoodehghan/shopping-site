import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../../store/action/shop-action.js";
import Button from "../button";

function ProductCard({ id, title, imgAlt, imgSrc, caption }) {
  const dispatch = useDispatch();
  const clickHandler = () => {
    const cardInfo = {
      id,
      title,
      imgAlt,
      imgSrc,
      caption,
    };

    dispatch(addItem(cardInfo));
  };
  return (
    <div
      className="flex flex-col  justify-between gap-6 p-5 shadow-sm shadow-gray-300 rounded-md"
      id={id}
    >
      <div className="flex flex-col gap-4">
        <img src={imgSrc} alt={imgAlt} className="w-44 self-center" />
        <h3 className="font-semibold text-lg">{title}</h3>
        <p>{caption}</p>
      </div>
      <Button type={"submit"} onClick={clickHandler} title={"Add To Card"} />
    </div>
  );
}

export default ProductCard;
