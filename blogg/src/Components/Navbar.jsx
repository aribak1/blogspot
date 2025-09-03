import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navigation = [
    { Name: "HOME", Link: "/" },
    { Name: "BLOGS", Link: "/blogs" },
    { Name: "CONTACT", Link: "/contact" },
    { Name: "DESTINATION", Link: "/destination" },
    // { Name: "ABOUT US", Link: "/aboutus" },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 glass-card border-b bg-pink-200 border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-2 ">
        <div className="flex justify-between items-center ">
          <Link className="font-bold text-2xl" to={"/"}>
            BLOG SPOT
          </Link>

          <div className="flex justify-between items-center gap-4 ">
            {navigation.map((allele) => (
              <Link className="font-semibold text-2xl " to={allele.Link}>
                {allele.Name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
