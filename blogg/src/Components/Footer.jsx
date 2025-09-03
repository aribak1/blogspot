import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Home,
  InstagramIcon,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bottom-0 bg-gradient-to-r from-gray-800 to-black text-white ">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-6 mx-auto max-w-7xl">
        {/* left section */}
        <div className="col-span-1">
          <div>
            <div>
              <div className="flex gap-2">
                <div>
                  <MapPin className="text-pink-700" />
                </div>
                <spam className="text-xl font-bold">BLOGSPOT</spam>
              </div>
            </div>
            <p className="mt-4 text-justify text-sm font-serif ">
              Welcome to my Blogspot website a personal space where I share
              insights, stories, and experiences on topics that matter to me
              and, hopefully, to you too! Thanks for stopping by, and feel free
              to explore, comment, and come back for more updates!
            </p>
            <div className="flex gap-2 mt-6 ">
              <a href="">
                <InstagramIcon className="text-pink-700 hover:text-pink-300 transition-colors" />
              </a>
              <a href="">
                <Twitter className="text-pink-700 hover:text-pink-300 transition-colors" />
              </a>
              <a href="">
                <Facebook className="text-pink-700 hover:text-pink-300 transition-colors" />
              </a>
            </div>
          </div>

          {/* next section */}
        </div>
        <div className="flex flex-col w-full items-center justify-center">
          <h1 className="font-semibold">Quick Links</h1>
          <ul className="flex flex-col gap-2 mt-4">
            <li>
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/blogs"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/destination"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Destination
              </Link>
            </li>
            {/* <li>
              <Link
                to="/aboutus"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Aboutus
              </Link>
            </li> */}
          </ul>
        </div>
        {/* right section */}
        <div>
          <h1>Contact Us</h1>
          <ul>
            <li className="flex gap-2 mt-6">
              <Mail className="text-pink-700 hover:text-pink-300 transition-colors" />
              <spam>aribaahmed@blogspot.com</spam>
            </li>
            <li className="flex gap-2 mt-6">
              <Phone className="text-pink-700 hover:text-pink-300 transition-colors " />
              <spam>425-900-8514</spam>
            </li>
            <li className="flex gap-2 mt-6">
              <MapPin className="text-pink-700 hover:text-pink-300 transition-colors" />
              <spam>New York, Manhattan</spam>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center pb-4">
        <p className="mt-4 text-sm text-pink-100">
          © 2025 BlogSpot all rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
