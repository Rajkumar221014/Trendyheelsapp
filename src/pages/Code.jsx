import React from "react";
import img1 from "../images/code4.jpg";

const Code = () => {
  return (
    <div className="w-full mb-20 ">
      <div className=" mt-24 ml-32 flex gap-16">
        <div className="w-[40rem] h-[30rem] bg-red-700">
          <img className="w-full h-full" src={img1} alt="" />
        </div>
        <div className=" text-8xl mt-16 ml-6 font-thin font">
          <h1>Fierce</h1>
          <h1>Friday</h1>
           <h1 className="text-6xl mt-5 mb-0 text-gray-600">20% OFF SITE WIDE</h1>
          <h2 className="text-3xl  border pl-1 border-blue-700 text-gray-700  w-60  inline">Code:-FierceFridays</h2>
          <button className="hover:text-pink-500" ><i class="ri-file-copy-line" ></i></button>
        </div>
       
      </div>
    </div>
  );
};

export default Code;
