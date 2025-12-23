import React from "react";
import { sampleData } from "../Constants";
import { useNavigate } from "react-router-dom";


export default function Carousels() {
  const datalist = sampleData.slice(16,40);
  console.log(datalist)
   
  return (
    <div className="carousel-item bg-white min-w-[97%] flex  p-1">
      <div className="pc-container flex gap-4  bg-blue-50 p-10 w-full overflow-scroll">
        {datalist.map(( data,index) => (
          <ImageCard img={data.img} productid={data.product_id}/>
        ))}
      </div>
    </div>
  );
}

function ImageCard({ img= "", productid = "", alt = "iamge" }) {
  const navigate = useNavigate();
  return (
     <img
      className="w-40 h-40 "
      src={img}
      alt={alt}
      onClick={() => navigate("/product/" + productid)}
    />       
  );        
}              




