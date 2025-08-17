import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center h-16 px-6">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide hover:text-blue-300 transition">
          <Link href="/">iTodo</Link>
        </div>

        {/* Menu */}
        {/* <ul className="flex gap-8 font-medium">
          <li>
            <Link
              href="/"
              className="hover:text-blue-300 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="hover:text-blue-300 transition duration-200"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="hover:text-blue-300 transition duration-200"
            >
              Contact
            </Link>
          </li>
        </ul> */}
      </div>
    </nav>
  );
};

export default Navbar;
