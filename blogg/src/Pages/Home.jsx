import React, { useEffect, useState } from "react";
import heroimg from "../assets/hero.webp";
import supabase from "../utils/Supabase";
import { Link } from "react-router-dom";
import {
  ArrowBigLeft,
  ArrowBigRight,
  ArrowDown,
  ArrowRight,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
const Home = () => {
  const [feature, setfeature] = useState([]);

  useEffect(() => {
    fetchfeature();
  }, []);
  async function fetchfeature() {
    const { data, error } = await supabase.from("blogs").select("*");
    if (error) {
      alert(error.message);
      return;
    }
    setfeature(data.slice(0, 3));
  }

  return (
    <motion.div
      className="mt-10 min-h-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full object-cover h-150 "
            src={heroimg}
            alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30">
            {" "}
          </div>
        </div>
        <div className="flex flex-col justify-center items-center relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold mt-20 animate-fade-in">
            EXPLORE THE
            <span className="block bg-gradient-to-r from-blue-50 to-purple-800 bg-clip-text text-transparent ">
              UNKNOWN
            </span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto mt-4">
            Discover breathtaking destinations, hidden gems, and unforgettable
            travel experiences from around the world. Let our blog inspire your
            next adventure with tips, guides, and stories worth exploring.
          </p>
          <div className="mt-6  gap-2 flex flex-cols justify-center items-center">
            <Link
              className="flex max-w-sm text-lg py-4 bg-pink-300 rounded-lg px-8 text-black font-semibold hover:bg-pink-800"
              to={"/blogs"}
            >
              Start Exploring
              <ArrowRight />
            </Link>
            <Link
              className=" max-w-sm text-lg py-4 bg-pink-300 rounded-lg px-8 text-black font-semibold hover:bg-pink-800"
              to={"/destinations"}
            >
              View Destinations
            </Link>
          </div>
        </div>
        <div className=" absolute bottom-8 left-1/2 trasnform -translate-x-1/2 animate-bounce ">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="text-center bg-white/10  rounded-full  animate-pulse">
              <ArrowDown className="text-pink-400 mt-2" />
            </div>
          </div>
        </div>
      </section>
      {/* feature blogs */}
      <section className="py-14 bg-white">
        {" "}
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Latest{" "}
              <span className="bg-gradient-to-r from-blue-500 to-purple-800 bg-clip-text text-transparent ">
                Adventures!
              </span>
            </h2>
            <p className="text-xl text-gray-800 mt-4 max-w-2xl mx-auto">
              Adventures open doors to new experiences, pushing us beyond
              comfort zones and filling life with unforgettable memories.{" "}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {feature.map((allele) => (
              <div className="glass-card  rounded-2xl  p-8 text-center group hover:scale-105 transition-transform duration-300">
                {" "}
                <div className="w-80 h-60  rounded-2xl ">
                  <img
                    src={allele.mainimage}
                    alt="img"
                    className="rounded-t-lg"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {allele.title}
                </h3>
                <p className="text-gray-600">{allele.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-15 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 flex flex-col justify-center">
          <Star className=" w-12 h-12 mx-auto mb-6 text-yellow-300" />
          <h2 className="text-4xl font-bold mb-6">
            Ready To Start Your Adventure?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Step into the unknown, embrace new experiences, and create memories
            that last a lifetime. Your next great journey begins now!
          </p>
          <div className="flex flex-col gap-4 justify-center max-w-xl">
            <Link
              to={"/destination"}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-pink-300 hover:text-pink-800 transition-colors"
            >
              Explore Destinations
            </Link>
            <Link
              to={"/contact"}
              className="border-2 border-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors "
            >
              ..Get In Touch..
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
