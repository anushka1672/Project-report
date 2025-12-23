import React, { useContext } from "react";
import { CartContext, CartCount } from "../App";
import { sampleData } from "../Constants";
import { data } from "react-router-dom";

const Cart = () => {
    let productData
  const { value, setValue } = useContext(CartContext);
  const { count, setCount } = useContext(CartCount);
  console.log("hello", value);

  function incrementQuantity(index) {
    const updated = [...value];
    if (!updated[index]) return;
    updated[index] = { ...updated[index], quantity: (updated[index].quantity || 0) + 1 };
    setValue(updated);
    setCount(updated.length);
  }

  function decrementQuantity(index) {
    const updated = [...value];
    if (!updated[index]) return;

    if ((updated[index].quantity || 0) > 1) {
      updated[index] = { ...updated[index], quantity: updated[index].quantity - 1 };
      setValue(updated);
      setCount(updated.length);
    } else {
    
      const filtered = updated.filter((_, i) => i !== index);
      setValue(filtered);
      setCount(filtered.length);
    }
  }
  console.log(" total products",value)

  return (
    <div className="flex w-screen  bg-gray-400 ">
      <div className="w-[80%] bg-white m-3">
        <div className="flex w-full justify-between p-7">
          <div className="flex flex-col gap-3  items-start ">
            <h1 className="text-3xl font-medium">Shopping Cart</h1>
            <a href="" className="text-sm text-blue-600">
              Deselect all items
            </a>
          </div>
          <span>Price</span>
        </div>
        <hr className="w-full border-t border-gray-300 mt-4" />
           
        {value.map((datas, index) => {
          console.log("selected data", datas);
          productData = sampleData.find((el) => {
            return el.product_id === datas.productId;
          });

          const data = {
           ... productData,
            quantity:datas. quantity
          }

          console.log("productdata",productData);
        

          return (
            <div key={datas.productId} className="w-full flex gap-5 ">
              <img
                className="h-70 w-70 flex items-center pr-5"
                src={data.img}
                alt=""
              />

              <div className="flex justify-between">
                <div className=" flex flex-col gap-2 w-[70%] ">
                  <h1 className=" text-xl font-lg ">{data.product_name}</h1>
                  <span className="text-lg text-blue-600">In stock</span>
                  <div>
                    <input type="checkbox" />
                    this will be a gift{" "}
                    <span className=" text-blue-600">learn more</span>
                  </div>
                  <div className="flex gap-5 pt-7 text-sm text-blue-600 w-full ">
                    <div className="flex justify-center items-center gap-12 border-2 border-amber-300 rounded-2xl pl-3 pr-3">
                      <span
                        className="text-2xl hover:cursor-pointer"
                        onClick={() => decrementQuantity(index)}
                      >
                        -
                      </span>
                      <span>{data.quantity}</span>
                      <span
                        className="text-2xl hover:cursor-pointer"
                        onClick={() => incrementQuantity(index)}
                      >
                        +
                      </span>
                    </div>
                    <span>Delete</span>
                    <span>Save for later</span>
                    <span>See more like this</span>
                    <span>Share</span>
                  </div>
                </div>

                <div className="flex flex-col  justify-items-start items-center pt-3">
                  <span className="text-lg font-medium flex ">
                    {data.actual_price}
                  </span>
                  <div className="flex gap-2 p-1">
                    <span className="bg-pink-800 text-white pl-1 pr-1 rounded-sm">
                      {data.discount_percentage}
                    </span>
                    <span>{data.discounted_price}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-col  w-[30%] p-3">
        <div className="flex flex-col  gap-2 bg-white  p-5  ">
          <div className="font-medium">
            Your order is eligible for FREE Delivery. Choose FREE Delivery
            option at checkout.
          </div>
          <div className="text-lg">
            subtotal(
            {count} items ):
          </div>
          <div className="flex">
            <input type="checkbox" />
            This order contains a gift
          </div>
          <button className="bg-amber-500  rounded-2xl flex flex-1 justify-center pt-1 pb-1">
            Proceed to Buy
          </button>
          <details className="border border-t border-gray-300  ">
            <summary className="hover:cursor-pointer">EMI Available</summary>
            <p className="pl-10 pr-10 ">
              Your order qualifies for EMI with valid credit cards (not
              available on purchase of Gold, Jewelry, Gift cards and Amazon pay
              balance top up). Learn more
            </p>
          </details>
        </div>
      
      </div>
    </div>
  );
};

export default Cart;
