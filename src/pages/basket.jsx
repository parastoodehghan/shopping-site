import React from "react";
import Header from "../components/header";
import { useSelector } from "react-redux";
import BasketCard from "../components/basket-card";

function Basket() {
  const shopList = useSelector((state) => state.shopList);

  return (
    <div>
      <Header />

      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 place-items-stretch gap-12 p-9">
        {shopList.map((item) => (
          <BasketCard
            key={item.id}
            id={item.id}
            title={item.title}
            imgSrc={item.imgSrc}
            imgAlt={item.imgAlt}
            caption={item.caption}
            count={item.count}
          />
        ))}
      </div>
    </div>
  );
}

export default Basket;
