import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoArrowForwardCircleSharp } from "react-icons/io5";
import axios from "axios";

const BestSeller = () => {
  const [products, setProducts] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        const data = res.data.products;

        // Filter clothes categories
   
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBestSellers();
  }, []);

  return (
    <div className="container mx-auto py-10 px-4">
      {/* TITLE */}
      <p className="text-2xl sm:text-3xl mb-8 tracking-wide">
        Best Sellers
      </p>

      {/* LOADING */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-80 bg-gray-200 animate-pulse rounded-xl"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {products.map((product) => {
            const isActive = activeMenu === product.id;

            return (
              <motion.div
                key={product.id}
                onMouseEnter={() => setActiveMenu(product.id)}
                onMouseLeave={() => setActiveMenu(null)}
                whileHover={{ y: -6 }}
                className="relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                {/* IMAGE */}
                <div className="h-64 sm:h-72 flex items-center justify-center bg-[#f5f5f5]">
                  <motion.img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full object-contain p-6"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* HOVER BUTTON */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 40 }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 right-0"
                    >
                      <button className="w-[90%] mx-auto bg-white text-black py-3 text-sm uppercase tracking-wide absolute bottom-28 left-0 right-0 rounded-lg shadow">
                        Select options
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* CONTENT */}
                <div className="p-4 flex items-center justify-between mt-auto">
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">
                      {product.title}
                    </p>

                    {/* PRICE + DISCOUNT */}
                    <div className="flex items-center gap-2 mt-1">
                      <p className="font-semibold text-sm sm:text-base">
                        ${product.price}
                      </p>

                      {product.discountPercentage > 0 && (
                        <span className="text-xs text-red-500">
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ICON */}
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <IoArrowForwardCircleSharp size={28} />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BestSeller;