import React, { useContext } from "react";
import { SearchedProducts } from "../App";

const ProductsPage = () => {
  const { searchedProducts } = useContext(SearchedProducts);
  return (
    <div>
     
      {searchedProducts.length === 0 ?(
       <div>page is not found</div>
      )
      :(searchedProducts.map((data, index) => {
      
              return (
                <div  key={index} className="parent flex flex-col w-full ">
                  
      
                  <div className="flex w-full p-1  gap-30 justify-between">
                    <div>
                      <img
                        className="h-70 w-70 flex items-center"
                        src={data.img}
                        alt=""
                      />
                    </div>
                    <div className=" flex flex-col w-[50%] gap-2 pt-10 ">
                      <h1 className=" text-xl font_normal">{data.product_name}</h1>
                      <span className="text-lg text-blue-600">In stock</span>
                       <div>
                          <input type="checkbox" />this will be a gift <span className=" text-blue-600">learn more</span>
                       </div>
                       
                    </div>
                    <div className="flex flex-col ">
                    <span className="text-lg font-medium flex ">{data.actual_price}</span>
                    <div className="flex gap-2 p-1">
                    <span className="bg-pink-800 text-white">{data.discount_percentage}</span>
                    <span>{data.discounted_price}</span>
                    </div>
                    </div>
                  </div>
                </div>
              );
            }))}
    </div>
  );
};

export default ProductsPage;
