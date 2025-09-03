import React, { useEffect, useState } from "react";
import supabase from "../utils/Supabase";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Allblogs = () => {
  const [blogs, setblogs] = useState([]);

  useEffect(() => {
    fetchblogs();
  }, []);
  async function fetchblogs() {
    const { data, error } = await supabase.from("blogs").select("*");
    if (error) {
      alert(error.message);
      return;
    }
    setblogs(data);
  }
  return (
    <motion.div
      className="mx-6 my-4 mt-16"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <section className="mb-10">
        <div>
          <h1 className="text-center font-bold text-3xl ">Travel Story</h1>
          <p className="text-center text-pink-400">
            discover amazing destination with our blogs
          </p>
        </div>
      </section>
      <section>
        <div className="flex flex-col justify-center items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((allele) => (
              <Link to={`/blogs/${allele.id}`}>
                <div>
                  <img
                    className="rounded-2xl w-85 h-[80%]"
                    src={allele.mainimage}
                    alt=""
                  />
                  <h3 className="mt-2 text-lg text-gray-900 font-semibold">
                    {allele.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Allblogs;
