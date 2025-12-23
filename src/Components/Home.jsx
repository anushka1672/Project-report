import React from "react";
import Box from "./Box";
import Carousels from "./Carousels";
import Pc from "./Pc";
import Header from "./Header";
import HomeCarousel from "./HomeCarousel";
import CategoryBar from "./CategoryBar";
import { sampleData } from "../Constants";

export default function Home({ value }) {
  console.log(value);

  function chunkArray(array, size) {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  }

  //  4 objects ko array mai convert kaare h
  const groupData = chunkArray(sampleData, 4);
  console.log("new array containg four objs", groupData);

  const datalist = groupData.slice(0, 4);
  console.log("datalist", datalist);

  const heading = [
    "Pick up where you left off",
    "Categories to explore",
    "Deals related to items you've",
    "saved",
    ["Get wholesale prices", "on 15 Cr + products"],
  ];

  return (
    <div className="w-full">
      <div className="w-full h-screen relative">
        <HomeCarousel />
        <div className="w-full flex gap-6 top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 absolute z-10 ">
          <Box datalist={datalist[0]} heading={heading[0]} />
          <Box datalist={datalist[1]} heading={heading[1]} />
          <Box datalist={datalist[2]} heading={heading[1]} />
          <div className="flex flex-col gap-2  truncate ">
            <div className="mr-4">
              <AnotherBox heading={heading[4]} data={sampleData[17]} />
            </div>
            <div className="ml-8 mr-8 mt-4">
              <ColumnBox data={sampleData[18]} />
            </div>
          </div>
        </div>
      </div>
      <Carousels />
      <Pc />
    </div>
  );
}

export function AnotherBox({ heading, data }) {
  return (
    <div className="bg-white  w-full mr-4 p-0 h-fit flex  justify-center">
      <div className="flex flex-col text-2xl font-bold pt-2 pl-2">
        {heading.map((el) => (
          <h1>{el}</h1>
        ))}
      </div>
      <img src={data.img} alt="" className="h-40 w-35 " />
    </div>
  );
}

export function ColumnBox({ data }) {
  console.log("coldata", data);
  return (
    <div className="bg-white  w-full mr-4 p-0 h-fit flex flex-col justify-center">
      <div className="flex w-full justify-between items-center">
        <div className=" truncate text-sm ">
          
          {/* {data.product_name} */}
        </div>
        <img src={data.img} alt="" className="h-40 w-35 " />
      </div>
        <div className="flex flex-col p-2 font-bold">
       <div className=" truncate">{data.product_name}</div>
          <div className="text-pink-600 text-xl">{data.discount_percentage}</div>
          <div>{data.discounted_price}</div>
        
        </div>
    </div>
  );
}
