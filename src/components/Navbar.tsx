"use client";

import Link from "next/link";
import { useState } from "react";
import {ChevronDown} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";

const Navbar= () => {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);

  // Hardcoded star count (we need to fetch dynamically if needed)
  const starCount = 0;

  return (
    <nav className="flex items-center justify-between px-50 py-3 shadow-sm bg-white relative">
      <Link href="/" className="text-2xl font-bold text-black">
         <Image
        src="/logo_clustr.png"
        alt="Clustr Logo"
        width={100}
        height={100}
        priority
      />
      </Link>

      <div className="hidden md:flex space-x-8 text-gray-700 font-medium relative">
        <div
          className="relative"
          onMouseEnter={() => setFeaturesOpen(true)}
          onMouseLeave={() => setFeaturesOpen(false)}
        >
          <button className="flex items-center hover:text-black">
            Features <ChevronDown size={16} className="ml-1" />
          </button>
          {featuresOpen && (
            <div className="absolute top-8 left-0 w-40 bg-white shadow-md rounded-lg py-2">
              <Link
                href="/"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                All links at once
              </Link>
              <Link
                href="/"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                url shortner
              </Link>
              <Link
                href="/"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                QR generator
              </Link>
            </div>
          )}
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPricingOpen(true)}
          onMouseLeave={() => setPricingOpen(false)}
        >
          <button className="flex items-center hover:text-black">
            Pricing <ChevronDown size={16} className="ml-1" />
          </button>
          {pricingOpen && (
            <div className="absolute top-8 left-0 w-40 bg-white shadow-md rounded-lg py-2">
              <Link
                href="/pricing/basic"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Basic
              </Link>
              <Link
                href="/pricing/pro"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Pro
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <Link
          href="https://github.com/SairamChinta/clustr"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-1"
        >
          <div className="rounded-full bg-white text-black">
            <FaGithub size={18} />
          </div>
          <span className="text-sm text-black font-medium">{starCount.toLocaleString()}</span>
        </Link>
        
        <Link
          href="/signup"
          className="rounded-full bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-900"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
