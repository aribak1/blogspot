import React, { useState } from "react";
import { motion } from "framer-motion";
import contactimg from "../assets/contact.jpg";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [fullname, setfullname] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");
  const data = {
    fullname: fullname,
    email: email,
    message: message,
  };

  function handlerefresh(e) {
    e.preventDefault();
    if (fullname == "" || email == "" || message == "") {
      alert("Please fiil the form");
      return;
    }
    emailjs
      .send("service_7ec56tt", "template_5n9hjap", data, "IVNT2NxhW_DkPIEQ8")
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          alert("Message sent Successfully");
        },
        (error) => {
          console.log("FAILED...", error);
          alert(error.message);
        }
      );
    setemail("");
    setfullname("");
    setmessage("");
  }
  function full(e) {
    setfullname(e.target.value);
  }
  function emailf(e) {
    setemail(e.target.value);
  }
  function messages(e) {
    setmessage(e.target.value);
  }
  return (
    <motion.div
      className="mt-10 min-h-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full">
        <div className=" z-0">
          <img
            src={contactimg}
            alt="contact"
            className="object-cover w-full h-[95vh] absolute"
          />
        </div>
        <div className="z-10 relative flex ">
          <div className="flex flex-col gap-4 max-w-xl  mt-50 ml-10">
            <h1 className="bg-blue-400 text-4xl font-bold px-4 text-white py-4 rounded">
              Contact Our Management!
            </h1>
            <p className="bg-purple-500 text-white px-4 py-2 font-semibold text-xl rounded">
              Have questions or need assistance? Get in touch with us today,
              we’d love to hear from you!
            </p>
          </div>
          <div className="mx-auto ">
            <div className="flex flex-col mt-30 gap-8 px-4 py-8 rounded-xl  bg-white rounded shadow-lg  justify-center ">
              <h1 className="text-center text-xl font-semibold">Contact us.</h1>

              <input
                type="text"
                placeholder="Full Name"
                required
                className="shadow-lg"
                value={fullname}
                onChange={full}
              />
              <input
                type="email"
                placeholder="Email"
                required
                className="shadow-lg"
                value={email}
                onChange={emailf}
              />
              <input
                type="text"
                placeholder="Message!"
                required
                className="shadow-lg"
                value={message}
                onChange={messages}
              />

              <button
                onClick={handlerefresh}
                className="shadow-lg bg-pink-400 rounded text-white hover:bg-pink-800 hover:text-black cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
