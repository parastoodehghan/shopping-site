import React from "react";
import ProductCard from "../product-card";

function Products() {
  const productsArray = [
    {
      id: 1,
      title: "Apple Watch",
      caption:
        "Apple Watch — The world's best in-ear Active Noise Cancellation, heart rate sensing during workouts, and an improved hearing health experience.",
      imgSrc:
        "https://dkstatics-public.digikala.com/digikala-products/31f16fa17cb280a8c6c5cbc50588384d16b7224a_1754242257.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      imgALt: "Apple Watch",
    },
    {
      id: 2,
      title: "Airpods",
      caption:
        "AirPods — The world's best in-ear Active Noise Cancellation, heart rate sensing during workouts, and an improved hearing health experience.",
      imgSrc:
        "https://dkstatics-public.digikala.com/digikala-products/47253d3d200446771fd7be0c5c68545a71728ce9_1745827634.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      imgALt: "Airpods",
    },
    {
      id: 3,
      title: "Iphone",
      caption:
        "iPhone 17. Center Stage front camera. Latest-generation Ceramic Shield. 6.3-inch ProMotion display. A19 chip. Five gorgeous colors.",
      imgSrc:
        "https://dkstatics-public.digikala.com/digikala-products/f4c0e5f4199abda603494b54e0655cbd0447405f_1765624240.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
      imgALt: "Iphone",
    },
  ];

  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 place-items-strech gap-12 p-9">
      {productsArray.map((item) => (
        <ProductCard
          key={item.id}
          id={item.id}
          title={item.title}
          imgAlt={item.imgALt}
          imgSrc={item.imgSrc}
          caption={item.caption}
        />
      ))}
    </div>
  );
}

export default Products;
