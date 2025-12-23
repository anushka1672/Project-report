import React from "react";

import { sampleData } from "../Constants";

import { useNavigate } from "react-router-dom";

export default function Box({ datalist ,heading}) {
  console.log("datalist now", datalist);

  return (
    <div className="flex flex-col items-center  p-1  w-[350px] bg-white">
      <div className="text-2xl font-bold">{heading}</div>
      <div className="flex justify-center w-[350px] flex-wrap bg-white gap-6 p-1">
        
      {datalist.map((data, index) => {
        return (
          <div key={index} className="w-[40%]">
            <div className="flex flex-col justify-center   w-full">
              <ImageCard {...data}/>
              <div className="truncate text-sm">{data.product_name}</div>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}



function ImageCard({ img = "", product_id = "", alt = "iamge" }) {
  const navigate = useNavigate();
  return (
    <img
      className="w-40 h-40 block align-middle "
    
      src={img}
      alt={alt}
      onClick={() => navigate("/product/" + product_id)}
    />
  );
}

