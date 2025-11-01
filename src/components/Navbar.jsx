import React from "react";

const Navbar = () => {
  return (
    <div >
      <div className="text-white px-8 py-8 nav-1 flex justify-between items-center text-2xl uppercase">
        <div className="relative">
          <h3 className="text-[#841F9F] font-bold">Fierce</h3>
          <h3 className="text-red-900 font-bold">Queen</h3>
          <span className="absolute -top-4 -right-16 tracking-tight leading-none transform rotate-[-90deg] px-6 py-10 text-[#808080]">
            .COM
          </span>
        </div>

        <div className="flex gap-16 text-2xl hover:scale-110">
          <a href="">Abouts</a>
          <a href="">Heels</a>
          <a href="">Boots</a>
          <a href="">Contacts</a>
        </div>
        <div className=" flex gap-5 cursor-pointer">
          <i class="ri-user-line"></i>
          <i class="ri-heart-line"></i>
          <i class="ri-shopping-bag-4-fill"></i>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
