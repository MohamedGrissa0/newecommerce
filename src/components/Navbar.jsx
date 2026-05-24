import React from "react";
import { FaInstagram } from "react-icons/fa6";

const Navbar = () => {
  return (
    <div>
      {/* Top Banner */}
      <div className="bg-red-500 py-3">
        <p className="text-center text-white text-sm">
          Free shipping for all orders from $60+
        </p>
      </div>

      {/* Top Info Bar */}
      <div className="container mx-auto hidden md:block">
        <div className="flex items-center justify-between py-4 px-2">

          {/* Social Section */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <FaInstagram />
              <p className="text-sm">100k Followers</p>
            </div>

            <div className="flex items-center space-x-2">
              <FaInstagram />
              <p className="text-sm">100k Followers</p>
            </div>
          </div>

          {/* Middle Text */}
          <div>
            <p className="text-sm text-center">
              Open Doors To A World Of Fashion | Discover More
            </p>
          </div>

          {/* Language Selector */}
          <div>
            <select className="border-2 rounded-md p-1 text-sm">
              <option defaultChecked>English</option>
              <option>Arabic</option>
            </select>
          </div>

        </div>
      </div>

      <hr />
    </div>
  );
};

export default Navbar;