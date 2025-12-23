import React from "react";
import { sampleData } from "../Constants";
import { useNavigate } from "react-router-dom";

export default function Pc() {
  const datalist  = sampleData.slice(40,55);
  console.log(datalist)
  
  return (
    <div className="carousel-item bg-white min-w-[97%] flex  p-1">
      <div className="pc-container flex gap-4  bg-blue-50 p-10 w-full overflow-scroll ">
        {datalist.map(( data,index) => (
          <Card img={data.img} productid={data.product_id}/>
        ))}
      </div>
    </div>
  );
}


function Card({img="",productid=""}){
  const navigate = useNavigate();
  return(
    
    <img src={img} alt="" onClick={()=> navigate("/Product/"+productid)} />
  )
}