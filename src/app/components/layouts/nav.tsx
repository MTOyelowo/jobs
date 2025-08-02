"use client";

import type { FC, JSX } from "react";
import { useEffect, useState } from "react";
import MaxWidth from "./max-width";
import Logo from "../common/logo";
import Button from "../common/button";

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
 * MOBILE FEATURES:
 * 6. Responsive design with hamburger menu on mobile (< md breakpoint)
 * 7. Animated hamburger icon that transforms to X when open
 * 8. Full-width mobile menu overlay with navigation links and buttons
 * 9. Mobile menu closes when nav links are clicked
 *
 * KEY FEATURES:
 * - Smooth animations using CSS transforms
 * - Scroll direction detection
 * - Smart link navigation handling
 * - Performance optimized with passive event listeners
 * - Mobile-first responsive design
 * - Accessible hamburger menu with proper ARIA labels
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

  // State to control mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

    // Close mobile menu if it's open
    setIsMobileMenuOpen(false);

    // Note: Navigation will remain hidden until user manually scrolls
    // The isNavigating flag will be reset in the scroll handler
  };

  // Function to toggle mobile menu open/closed
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Function to close mobile menu (used when clicking outside or on links)
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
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

          {/* Desktop Navigation links - visible on medium screens and larger */}
          <div className="hidden md:flex gap-[50px]">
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

          {/* Desktop Action buttons - visible on medium screens and larger */}
          <div className="hidden md:flex gap-[14px]">
            <Button
              variant="outline"
              size="md"
              onClick={() => console.log("Login clicked")}
            >
              Login
            </Button>
            <Button
              variant="filled"
              size="md"
              onClick={() => console.log("Sign up clicked")}
            >
              Sign up Free
            </Button>
          </div>

          {/* Mobile menu button - visible on small screens only */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
            aria-label="Toggle mobile menu"
          >
            {/* Hamburger icon - three horizontal lines */}
            <span
              className={`h-0.5 w-6 bg-[#111827] transition-all duration-300 ${
                isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-[#111827] transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-[#111827] transition-all duration-300 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </MaxWidth>

      {/* Mobile Menu Overlay - slides down from top when open */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <MaxWidth>
            <div className="py-6 space-y-4">
              {/* Mobile Navigation Links */}
              <div className="space-y-4">
                {navItems.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={handleNavClick} // Hide nav and close mobile menu when clicked
                    className="block text-lg text-[#111827] hover:text-[#149DFF] transition-colors"
                  >
                    {item.title}
                  </a>
                ))}
              </div>

              {/* Mobile Action Buttons */}
              <div className="pt-4 space-y-3">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    closeMobileMenu();
                    console.log("Mobile Login clicked");
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="filled"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    closeMobileMenu();
                    console.log("Mobile Sign up clicked");
                  }}
                >
                  Sign up Free
                </Button>
              </div>
            </div>
          </MaxWidth>
        </div>
      )}
    </nav>
  );
};

export default Nav;
