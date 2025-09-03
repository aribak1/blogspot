import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import supabase from "../utils/Supabase";
import { Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
const SingleBlog = () => {
  const [blog, setblog] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    fetchblog();
  }, [id]);
  async function fetchblog() {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("id", id);
    if (error) {
      alert(error.message);
      return;
    }
    setblog(data);
    console.log(data);
  }

  function formatdate(date) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <img
        className="w-full h-120 object-cover mb-8"
        src={blog[0]?.mainimage}
        alt=""
      />
      <div className="relative  mx-8 mb-6">
        <div className="flex  gap-2 item-center px-3 py-1 z-10 rounded-full font-md text-sm bg-white/20 backdrop-blur-sm ">
          {" "}
          <MapPin />
          {blog[0]?.destination}{" "}
        </div>
        <h1>{blog[0]?.title}</h1>
        <div>
          <Calendar />
          {formatdate(blog[0]?.created_at)}
        </div>
        s
      </div>
      <div className="flex gap-6 ml-6">
        <p className="w-[200px] mr-[200px]">{blog[0]?.para1}</p>
        <img className="w-sm rounded ml-80" src={blog[0]?.referimg1} alt="" />
      </div>
      <div className="flex gap-6 ml-6 mt-8 mb-10">
        <img className="w-sm rounded mr-80" src={blog[0]?.referimg2} alt="" />
        <p className="w-[200px] ml-[200px]">{blog[0]?.para2} </p>
      </div>
      <div className="text-center mt-6 mb-6 font-semibold">
        <p>{blog[0]?.content}</p>
      </div>
    </motion.div>
  );
};

export default SingleBlog;
