"use client";

import type { FC, JSX } from "react";
import { useEffect, useState } from "react";
import MaxWidth from "./max-width";
import Logo from "../common/logo";

/**
 * Smart Navigation Component with Hide/Show Behavior
 *
 * BEHAVIOR OVERVIEW:
 * 1. Visible when at the top of the page
 * 2. Hides when scrolling DOWN (any amount)
 * 3. Shows when scrolling UP (from anywhere)
 * 4. Hides when clicking navigation links and stays hidden until manual scroll
 * 5. Background changes from transparent (at top) to white (when scrolled)
 *
 * KEY FEATURES:
 * - Smooth animations using CSS transforms
 * - Scroll direction detection
 * - Smart link navigation handling
 * - Performance optimized with passive event listeners
 */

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
  // State to control navigation visibility (show/hide)
  const [isVisible, setIsVisible] = useState(true);

  // Track the last scroll position to determine scroll direction
  const [lastScrollY, setLastScrollY] = useState(0);

  // Track if user is at the top of the page
  const [isAtTop, setIsAtTop] = useState(true);

  // Flag to prevent auto-showing nav after clicking a link
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    // Function to handle scroll events
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if we're at the very top of the page (within 10px)
      const atTop = currentScrollY < 10;
      setIsAtTop(atTop);

      // Reset navigation flag when user manually scrolls
      // This allows nav to respond to scroll direction again
      if (isNavigating) {
        setIsNavigating(false);
      }

      if (atTop) {
        // Always show navigation when at the top of the page
        setIsVisible(true);
      } else if (!isNavigating) {
        // Only respond to scroll direction if not currently navigating
        if (currentScrollY > lastScrollY) {
          // User is scrolling DOWN - hide the navigation
          setIsVisible(false);
        } else {
          // User is scrolling UP - show the navigation
          setIsVisible(true);
        }
      }

      // Update the last scroll position for next comparison
      setLastScrollY(currentScrollY);
    };

    // Add scroll event listener with passive option for better performance
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup: remove event listener when component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isNavigating]); // Re-run effect when these dependencies change

  const handleNavClick = () => {
    // Hide navigation immediately when user clicks a nav link
    setIsVisible(false);

    // Set navigation flag to prevent auto-showing during scroll-to-section
    setIsNavigating(true);

    // Note: Navigation will remain hidden until user manually scrolls
    // The isNavigating flag will be reset in the scroll handler
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        // Control visibility: translate-y-0 shows nav, -translate-y-full hides it
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        // Change background: transparent at top, white with shadow when scrolled
        !isAtTop ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <MaxWidth>
        <div className="flex items-center justify-between py-7">
          {/* Logo section - left side of navigation */}
          <Logo width={151} height={36} />

          {/* Navigation links - center of navigation */}
          <div className="flex gap-[50px]">
            {navItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                onClick={handleNavClick} // Hide nav when link is clicked
                className="text-base text-[#111827]"
              >
                {item.title}
              </a>
            ))}
          </div>

          {/* Action buttons - right side of navigation */}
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
