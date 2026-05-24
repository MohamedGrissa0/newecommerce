import React, { useEffect, useState } from "react";
import { IoArrowForwardCircleSharp } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const categoryImages = {
  "mens-shirts":
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
  "womens-dresses":
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  tops: "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
  "mens-shoes":
    "https://images.unsplash.com/photo-1528701800489-20be3c6e3c2b",
  "womens-shoes":
    "https://images.unsplash.com/photo-1519741497674-611481863552",
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        const products = res.data.products;

        const grouped = {};

        products.forEach((item) => {
          if (!grouped[item.category]) {
            grouped[item.category] = {
              count: 0,
              rating: 0,
            };
          }
          grouped[item.category].count++;
          grouped[item.category].rating += item.rating;
        });


        const formatted = Object.keys(grouped).map((cat) => ({
          name: cat,
          count: grouped[cat].count,
          rating: (grouped[cat].rating / grouped[cat].count).toFixed(1),
        }));

        setCategories(formatted);
        console.log(categories)
      } catch (err) {
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);



  return (
    <div className="container mx-auto py-10 px-4">
      {/* TITLE */}
      <p className="text-2xl sm:text-3xl mb-8 tracking-wide">
        Sort by Categories
      </p>

      {/* ERROR */}
      {error && (
        <p className="text-red-500 text-center mb-6">{error}</p>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-48 bg-gray-200 animate-pulse rounded-2xl"
            />
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {categories.map((cat, index) => {
            const isActive = activeCard === index;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                whileHover={{ y: -6 }}
                className="relative group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
              >
                {/* IMAGE */}
                <div className="h-40 bg-gray-100 flex items-center justify-center">
                  <motion.img
                    src={
                      categoryImages[cat.name] ||
                      "https://images.unsplash.com/photo-1445205170230-053b83016050"
                    }
                    alt={cat.name}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.1 }}
                  />
                </div>

                {/* HOVER OVERLAY */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3"
                    >
                    
                      <button className="border border-white text-white px-4 py-2 text-sm rounded-lg" onClick={() => navigate(`/category/${cat}`)}>
                        View
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* CONTENT */}
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-gray-700">
                      {cat.name.replace("-", " ")}
                    </p>

                    <p className="text-xs text-gray-500">
                      {cat.count} items
                    </p>

                    {/* ⭐ RATING */}
                    <div className="flex items-center gap-1 mt-1">
                      {"★".repeat(Math.round(cat.rating))}
                      {"☆".repeat(5 - Math.round(cat.rating))}
                      <span className="text-xs ml-1 text-gray-500">
                        ({cat.rating})
                      </span>
                    </div>
                  </div>

                  {/* ICON */}
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <IoArrowForwardCircleSharp size={30} />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default Categories;