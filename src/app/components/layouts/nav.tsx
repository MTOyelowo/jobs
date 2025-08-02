"use client";

import type { FC, JSX } from "react";
import { useEffect, useState } from "react";
import MaxWidth from "./max-width";
import Logo from "../common/logo";

interface navItem {
  title: string;
  href: string;
}

const navItems: navItem[] = [
  { title: "Features", href: "#features" },
  { title: "How it Works", href: "#how_it_works" },
  { title: "Pricing", href: "#pricing" },
  { title: "Testimonials", href: "#testimonials" },
];

const Nav: FC = (): JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <MaxWidth>
        <div className="flex items-center justify-between py-7">
          <Logo width={151} height={36} />
          <div className="flex gap-[50px]">
            {navItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="text-base text-[#111827]"
              >
                {item.title}
              </a>
            ))}
          </div>
          <div className="flex gap-[14px]">
            <button className="px-5 py-[10px] bg-transparent text-[#149DFF] border border-[#149DFF] rounded-[10px]">
              Login
            </button>
            <button className="px-5 py-[10px] bg-[#149DFF] text-white border border-[#149DFF] rounded-[10px]">
              Sign up Free
            </button>
          </div>
        </div>
      </MaxWidth>
    </nav>
  );
};

export default Nav;
