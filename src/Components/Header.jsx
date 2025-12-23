import React, { useContext } from "react";
import Amazon_img from "../assets/Amazon-img.svg";
import { Link, useNavigate } from "react-router-dom";
import { CartCount, SearchedProducts } from "../App";
import { sampleData } from "../Constants";

export default function Header() {
  const navigateback= useNavigate();
  const navigate = useNavigate();
  const { count, setCount } = useContext(CartCount);
  const {searchedProducts, setSearchedProducts} = useContext(SearchedProducts);

  function searchinput() {
    const input = document.getElementById("seachvalue").value;
    console.log("the value of search is", input);
    let searchitem = sampleData.filter((value) =>
      value.product_name.toLowerCase().includes(input.toLowerCase())
    );
    console.log("the result of search item", searchitem);

    setSearchedProducts(searchitem);
    navigate("/search");
  }

  const divClassName = "hover:border-white border border-transparent";

  const HeaderBox = ({
    className = "",
    Image = null,
    subContent = "",
    content = "",
    dropdown = false,
  }) => {
    return (
      <div
        className={`  hover:border-white border border-transparent px-4 py-1 flex justify-center items-center `}
      >
        {Image ? <Image /> : null}
        <div
          className={` ${className} flex flex-col justify-center items-start  text-white `}
        >
          <span className=" text-xs font-medium leading-4">{subContent}</span>
          <span className="flex justify-center items-center gap-1 flex-nowrap text-sm font-bold leading-4">
            {content}
            {dropdown ? (
              <img
                className="w-3 h-3 "
                src="https://img.icons8.com/FFFFFF/forma-regular-filled/48/sort-down.png"
                alt="sort-down"
              />
            ) : null}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-screen bg-[#131921] flex gap-2 px-4 py-1">
      <img
        className=" h-17 w-30  hover:cursor-pointer hover:border-2 border-white rounded-2xl "
        src={Amazon_img}
        alt=""
        onClick={ ()=>navigateback ("/")}
      />

      <HeaderBox
        Image={null}
        subContent="Delivering to Agra 282007"
        content="Update location"
      />

      <form className="flex flex-1 text-black bg-white m-3 rounded-md  ">
        <select name="" id="" className="bg-gray-400 rounded-l-md">
          <option>add</option>
        </select>
        <input
          type="text"
          className="bg-white flex-1"
          id="seachvalue"
          onChange={searchinput}
        />

        <button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="40"
            height="30"
            viewBox="0 0 50 50"
          >
            <path d="M 21 3 C 11.601563 3 4 10.601563 4 20 C 4 29.398438 11.601563 37 21 37 C 24.355469 37 27.460938 36.015625 30.09375 34.34375 L 42.375 46.625 L 46.625 42.375 L 34.5 30.28125 C 36.679688 27.421875 38 23.878906 38 20 C 38 10.601563 30.398438 3 21 3 Z M 21 7 C 28.199219 7 34 12.800781 34 20 C 34 27.199219 28.199219 33 21 33 C 13.800781 33 8 27.199219 8 20 C 8 12.800781 13.800781 7 21 7 Z"></path>
          </svg>
        </button>
      </form>
      <HeaderBox content="🚩 En" dropdown />
      <HeaderBox
        subContent="Hello,sign in"
        content="Account and Lists"
        dropdown
      />
      <HeaderBox subContent="Returns &" content="Orders" />
      {/* <img className='w-20 h-14 bg-amber-50' src="https://www.svgrepo.com/show/530571/conversation.svg" alt="" /> */}
      <Link to="/cart">
        <span className="absolute text-white right-7 top-0 ">{count}</span>
        <svg
          className="cursor-pointer"
          width="69px"
          height="69px"
          viewBox="0 0 1024 1024"
          class="icon"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          fill="#000000"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <path
              d="M960.1 258.4H245.8l-36.1-169H63.9v44h110.2l26.7 125 100.3 469.9 530 0.4v-44l-494.4-0.3-22.6-105.9H832l128.1-320.1z m-65 44L855.6 401H276.3l-21.1-98.6h639.9zM304.8 534.5L279.7 417h569.5l-47 117.5H304.8z"
              fill="#ffffff"
            ></path>
            <path
              d="M375.6 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72 72-32.2 72-72-32.3-72-72-72zM732 810.6c28.7 0 52 23.3 52 52s-23.3 52-52 52-52-23.3-52-52 23.3-52 52-52m0-20c-39.7 0-72 32.2-72 72s32.2 72 72 72c39.7 0 72-32.2 72-72s-32.3-72-72-72zM447.5 302.4h16v232.1h-16zM652 302.4h16v232.1h-16z"
              fill="#c22624"
            ></path>
            <path d="M276.3 401l3.4 16-3.4-16z" fill="#343535"></path>
          </g>
        </svg>
      </Link>
    </div>
  );
}
