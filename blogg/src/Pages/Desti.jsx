import React, { useEffect, useState } from "react";
import "animate.css";
import supabase from "../utils/Supabase";
import { motion } from "framer-motion";
import AnimatedSubtitle from "../Components/Animatedtext";

const Desti = () => {
  const [destiinfo, setdestoinfo] = useState([]);
  useEffect(() => {
    fetchdest();
  }, []);
  async function fetchdest() {
    const { data, error } = await supabase
      .from("blogs")
      .select("destination, mainimage");
    if (error) {
      alert(error.message);
      return;
    }
    setdestoinfo(data);
    console.log(data);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      Desti{" "}
      <div className="mt-5">
        <div className="w-full bg-gradient-to-br from-pink-600 to-purple-800 py-60">
          <div className="text-white text-center">
            <AnimatedSubtitle text={"DESTINATION'S"} />

            <p className="font-semibold ">
              Explore the World's
              <span className="text-black font-bold animate__hinge">
                {" "}
                Hidden
              </span>{" "}
              Treasures
            </p>
          </div>
        </div>
        <div className="text-center mx-auto mt-8">
          {" "}
          <h1 className="text-3xl font-bold">Explores Our Destination's</h1>
          <p className="w-xl text-center mx-auto mb-6">
            From bustling cities to serene landscapes, discover the world
            through our curated collection of travel experiences.
          </p>
          <div className="grid grid-cols-3 gap-6 mx-4 ">
            {destiinfo.map((allele) => (
              <div className="flex flex-col justify-center mx-auto">
                <img
                  src={allele.mainimage}
                  alt="img"
                  className="rounded-xl w-80 h-60"
                />
                <h4 className="text-lg">{allele.destination}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Desti;
