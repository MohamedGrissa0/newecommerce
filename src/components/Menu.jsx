import React, { useState } from "react";
import { MdOutlineKeyboardArrowDown, MdMenu, MdClose } from "react-icons/md";
import { RiArrowUpSLine } from "react-icons/ri";
import { CiSearch, CiHeart, CiShoppingCart } from "react-icons/ci";
import { GoPerson } from "react-icons/go";

const Menu = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menu = [
    { id: 1, title: "Home", items: ["Men","Women","Kids","Unisex","T-Shirts","Shirts","Hoodies","Sweatshirts","Jackets","Coats","Jeans","Pants","Shorts","Tracksuits","Activewear","Underwear","Sleepwear","Dresses","Skirts","Tops"] },
    { id: 2, title: "Shops", items: ["All Shops","New Store","Featured","Top Rated","Nearby","Luxury","Streetwear","Sport","Kids","Women","Men","Outlet","Seasonal","Online","Local","International","Eco","Vintage","Designer","Budget"] },
    { id: 3, title: "Products", items: ["New","Best","Sale","Trending","Limited","Premium","Basics","Seasonal","Streetwear","Luxury","Sport","Casual","Formal","Accessories","Footwear","Bags","Hats","Outerwear","Bundles","Gift Cards"] },
    { id: 4, title: "Pages", items: ["About","Contact","FAQ","Privacy","Terms","Shipping","Returns","Size Guide","Track","Blog","Careers","Support","Affiliate","Reviews","Lookbook","Store Locator","Newsletter","Account","Login","Register"] },
  ];

  return (
    <div className="w-full border-b bg-white relative z-50"
                  onMouseLeave={() => setActiveMenu(null)}
>

      {/* TOP BAR */}
      <div className="container mx-auto flex items-center justify-between py-4 px-4">

        {/* LEFT MENU (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {menu.map((item) => (
            <div
              key={item.id}
              className="relative cursor-pointer group"
              onMouseEnter={() => setActiveMenu(item.id)}
            >
              <div className="flex items-center gap-1 text-gray-700 group-hover:text-black transition">
                <span className="font-medium">{item.title}</span>
                {activeMenu === item.id ? <RiArrowUpSLine /> : <MdOutlineKeyboardArrowDown />}
              </div>

              <div className="h-[2px] w-0 bg-black group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* MOBILE ICON (hamburger) */}
        <div className="md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <MdClose size={26} /> : <MdMenu size={26} />}
          </button>
        </div>

        {/* LOGO */}
        <div className="text-base md:text-lg font-bold tracking-wider text-center">
          ZIGZAGG <span className="text-gray-400 hidden sm:inline">| DESTINATION</span>
        </div>

        {/* ICONS */}
        <div className="flex items-center gap-4 text-gray-700">
          <CiSearch size={22} className="cursor-pointer hover:text-black" />
          <GoPerson size={22} className="cursor-pointer hover:text-black" />
          <CiHeart size={22} className="cursor-pointer hover:text-black hidden sm:block" />
          <CiShoppingCart size={22} className="cursor-pointer hover:text-black" />
        </div>
      </div>

      {/* DESKTOP DROPDOWN */}
      {activeMenu && (
        <div className="hidden md:block absolute left-0 w-full bg-white shadow-xl border-t transition-all duration-300">
          <div className="container mx-auto p-8 grid grid-cols-5 gap-4">
            {menu
              .find((m) => m.id === activeMenu)
              ?.items.map((item, index) => (
                <div
                  key={index}
                  className="text-sm text-gray-600 hover:text-black hover:translate-x-1 transition cursor-pointer"
                >
                  {item}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-screen bg-white z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="font-bold">Menu</h2>
          <button onClick={() => setMobileOpen(false)}>
            <MdClose size={26} />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {menu.map((item) => (
            <div key={item.id}>
              <p className="font-semibold mb-2">{item.title}</p>
              <div className="grid grid-cols-2 gap-2">
                {item.items.slice(0, 6).map((el, i) => (
                  <div key={i} className="text-sm text-gray-600">
                    {el}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;