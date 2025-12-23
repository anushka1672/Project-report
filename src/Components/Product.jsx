import React, { useContext, useEffect, useState } from "react";
import { sampleData } from "../Constants";
import { useParams } from "react-router-dom";
import { CartContext, CartCount } from "../App";

export default function Product() {
  const { productId = "" } = useParams();
  const { value, setValue } = useContext(CartContext);
    const {count,setCount} = useContext(CartCount);

  function handlesubmit(productId) {
    const existingProductIndex = value.findIndex((item) => item.productId === productId);
    let updated = [];

    if (existingProductIndex !== -1) {
      updated = [...value];
      updated[existingProductIndex] = {
        ...updated[existingProductIndex],
        quantity: (updated[existingProductIndex].quantity || 0) + 1,
      };
    } else {
      updated = [...value, { productId: productId, quantity: 1 }];
    }

    setValue(updated);
    // Keep cart count equal to number of distinct items
    setCount(updated.length);
  }

  console.log("value is", value)
  const data = sampleData.find(({ product_id }) => product_id === productId);
  // console.log(data);

  return (
    <div className="max-w-4xl p-6 bg-white rounded-2xl shadwo-md">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={data.img}
          alt={data.product_name}
          className="w-full md:w-1/2 rounded-xl"
        />
        <div className="md:w-1/2 space-y-2">
          <h2 className="text-2xl font-bold">{data.product_name}</h2>
          <p className="text-gra y-500">{data.category}</p>
          <p className="text-lg font-semibold text-green-600">
            {data.actual_price}
          </p>
          <p className="text-yellow-500">{data.rating}</p>
          <p className="text-sm  text-gray-700">{data.about_product}</p>
          <a
            href={data.product_link}
            className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            view on amazon{" "}
          </a>
          <button
            className="bg-amber-500 text-xl font-medium p-2 rounded-md m-5 hover:cursor-pointer"
            onClick={() => handlesubmit(productId)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
