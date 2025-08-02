"use client";

import type { FC, JSX } from "react";
import React from "react";
import classNames from "classnames";

/**
 * PRICING COMPONENT - EDUCATIONAL VERSION
 *
 * This component demonstrates several key React concepts:
 * 1. Component composition and reusability
 * 2. Props and TypeScript interfaces
 * 3. Conditional rendering
 * 4. Data management and separation of concerns
 * 5. CSS class management with classNames library
 *
 * The component is structured to be easy to understand and modify.
 */

// ===== DATA LAYER =====
// Separating data from UI makes it easier to maintain and update
const pricingPlans = {
  free: {
    title: "Free",
    subtitle: "Have a go and test your superpowers",
    price: 0,
    features: [
      "Up to 5 job applications",
      "Basic email notifications",
      "Session management",
      "Basic statistics",
      "Watch ads for application",
    ],
    buttonText: "Sign Up for Free",
  },
  pro: {
    title: "Pro",
    subtitle: "Experiment the power of infinite possibilities",
    price: 5,
    features: [
      "Unlimited job applications",
      "Priority support",
      "Document templates",
      "Advanced notifications",
      "No ads",
    ],
    buttonText: "Get Premium",
  },
};

// ===== SMALL REUSABLE COMPONENTS =====

/**
 * CheckmarkIcon Component
 *
 * Purpose: Creates the green checkmark icons for features
 * Why separate: Avoids code duplication, easier to modify styling
 *
 * Props:
 * - variant: "free" or "pro" (affects the checkmark style)
 */
const CheckmarkIcon = ({ variant }: { variant: "free" | "pro" }) => {
  return (
    <div className="relative w-[26px] h-[26px]">
      {/* Green circular background */}
      <div className="absolute inset-0 rounded-full bg-[#6DD130]" />

      {/* Blue overlay with different opacity for each variant */}
      <div
        className={classNames(
          "absolute inset-0 rounded-full bg-[#149DFF]",
          variant === "free" ? "opacity-70" : "opacity-60"
        )}
      />

      {/* White checkmark - different styles for free vs pro */}
      {variant === "free" ? (
        // Free version: simple rotated border
        <div className="absolute left-[8px] top-[10px] w-[8px] h-[5px] border-2 border-white rotate-45" />
      ) : (
        // Pro version: more complex checkmark with specific transform origin
        <div
          className="absolute left-[8px] top-[10px] w-[8px] h-[5px] border-b-2 border-l-2 border-white rotate-[-45deg]"
          style={{ transformOrigin: "bottom left" }}
        />
      )}
    </div>
  );
};

// ===== MAIN CARD COMPONENTS =====

/**
 * FreeCard Component
 *
 * Purpose: Displays the free pricing tier
 * Structure: Uses absolute positioning to match the design exactly
 *
 * Key concepts demonstrated:
 * - Conditional styling with classNames
 * - Array mapping for feature lists
 * - Event handling with onClick
 */
const FreeCard = () => {
  // Get the free plan data
  const plan = pricingPlans.free;

  const handleClick = () => {
    console.log("Free plan selected");
    // Here you would typically:
    // - Navigate to signup page
    // - Call an API
    // - Update global state
  };

  return (
    <div className="w-[374px] h-[644px] rounded-[20px] bg-white shadow-md relative">
      {/* HEADER SECTION - Title, subtitle, and price */}
      <div className="absolute top-[40px] left-[82px] w-[210px] h-[177px]">
        {/* Plan title */}
        <h2 className="absolute top-0 left-[73px] text-[30px] font-semibold leading-[36px] text-[#111827] text-center">
          {plan.title}
        </h2>

        {/* Plan description */}
        <p className="absolute top-[46px] left-0 w-[210px] h-[54px] text-center text-[#A6A6A6] text-[18px] font-medium leading-[27px]">
          {plan.subtitle}
        </p>

        {/* Price display */}
        <div className="absolute top-[113px] left-[60px] flex items-start gap-1">
          <span className="text-[18px] font-medium text-[#A6A6A6]">$</span>
          <span className="text-[50px] font-semibold text-[#111827]">
            {plan.price}
          </span>
          <span className="text-[18px] font-medium text-[#111827]">/month</span>
        </div>
      </div>

      {/* FEATURES SECTION - List of what's included */}
      <div className="absolute top-[239px] left-[20px] w-[334px] h-[380px] rounded-[10px] bg-[#F9FAFB] p-[30px]">
        <ul className="space-y-[22px]">
          {/* Map through features array to create list items */}
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-[16px]">
              {/* Custom checkmark icon */}
              <CheckmarkIcon variant="free" />
              {/* Feature text */}
              <span className="text-[18px] font-medium leading-[30px] text-[#111827]">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CALL-TO-ACTION BUTTON */}
      <button
        className="absolute top-[530px] left-[57px] w-[260px] h-[64px] bg-white text-[#149DFF] border border-[#149DFF] rounded-[20px] shadow-md font-semibold text-[18px] leading-[30px]"
        onClick={handleClick}
      >
        {plan.buttonText}
      </button>
    </div>
  );
};

/**
 * ProCard Component
 *
 * Purpose: Displays the premium pricing tier
 * Differences from FreeCard:
 * - Blue background with decorative ellipse
 * - White text on colored background
 * - Different button styling
 * - White container for features
 */
const ProCard = () => {
  // Get the pro plan data
  const plan = pricingPlans.pro;

  const handleClick = () => {
    console.log("Pro plan selected");
    // Here you would typically handle premium plan selection
  };

  return (
    <div className="relative w-[374px] h-[644px] rounded-[20px] bg-[#149DFF] overflow-hidden">
      {/* DECORATIVE BACKGROUND - Large blue circle for visual appeal */}
      <div className="absolute w-[600px] h-[600px] bg-[#6BA1C8] left-[-113px] top-[143px] rounded-full" />

      {/* HEADER SECTION - Similar to free but with white text */}
      <div className="absolute top-[40px] left-[82px] w-[210px] h-[177px]">
        {/* Plan title - white text for contrast */}
        <h2 className="absolute top-0 left-[73px] text-[30px] font-semibold leading-[36px] text-white text-center">
          {plan.title}
        </h2>

        {/* Plan description - white text */}
        <p className="absolute top-[46px] left-0 w-[210px] h-[54px] text-center text-white text-[18px] font-medium leading-[27px]">
          {plan.subtitle}
        </p>

        {/* Price display - all white text */}
        <div className="absolute top-[113px] left-[60px] flex items-start gap-1">
          <span className="text-[18px] font-medium text-white">$</span>
          <span className="text-[50px] font-semibold text-white">
            {plan.price}
          </span>
          <span className="text-[18px] font-medium text-white">/month</span>
        </div>
      </div>

      {/* FEATURES SECTION - White container for contrast against blue background */}
      <div className="absolute top-[239px] left-[20px] w-[334px] h-[380px] bg-white rounded-[10px] shadow">
        {/* Different layout for pro features - absolute positioning within container */}
        <ul className="absolute top-[26px] left-[0] w-full flex flex-col items-start gap-[20px] px-[37px]">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-4">
              {/* Pro version of checkmark icon */}
              <CheckmarkIcon variant="pro" />
              {/* Feature text */}
              <span className="text-[#111827] text-[18px] leading-[30px] font-medium">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CALL-TO-ACTION BUTTON - Blue background to match card theme */}
      <button
        className="absolute top-[530px] left-[57px] w-[260px] h-[64px] bg-[#149DFF] text-white font-semibold text-[18px] leading-[30px] rounded-[20px] shadow-md"
        onClick={handleClick}
      >
        {plan.buttonText}
      </button>
    </div>
  );
};

// ===== MAIN COMPONENT =====

/**
 * Pricing Component
 *
 * Purpose: Main component that displays both pricing cards side by side
 *
 * Layout concepts:
 * - Flexbox for centering and card arrangement
 * - Responsive padding and spacing
 * - Full viewport height for proper centering
 *
 * This component demonstrates:
 * - Component composition (using FreeCard and ProCard)
 * - Layout with CSS Flexbox
 * - Responsive design principles
 */
const Pricing: FC = (): JSX.Element => {
  return (
    <div className="flex justify-center items-center min-h-screen p-8">
      {/* Container for both cards with gap between them */}
      <div className="flex gap-8">
        {/* Free tier card */}
        <FreeCard />

        {/* Premium tier card */}
        <ProCard />
      </div>
    </div>
  );
};

export default Pricing;

/**
 * LEARNING NOTES FOR STUDENTS:
 *
 * 1. COMPONENT STRUCTURE:
 *    - Data is separated from UI components
 *    - Small, focused components (CheckmarkIcon)
 *    - Clear component hierarchy
 *
 * 2. REACT CONCEPTS USED:
 *    - Functional components with hooks
 *    - Props and prop destructuring
 *    - Array mapping with .map()
 *    - Event handling with onClick
 *    - Conditional rendering
 *
 * 3. CSS CONCEPTS:
 *    - Absolute positioning for precise layout
 *    - Flexbox for alignment and spacing
 *    - CSS transforms (rotate, transform-origin)
 *    - Layered backgrounds with opacity
 *
 * 4. BEST PRACTICES DEMONSTRATED:
 *    - Separation of concerns (data vs UI)
 *    - Consistent naming conventions
 *    - Reusable components
 *    - Clear commenting
 *    - TypeScript for type safety
 *
 * 5. EASY MODIFICATIONS:
 *    - Change prices: Update pricingPlans object
 *    - Add features: Add to features array
 *    - Change colors: Update className color values
 *    - Add new plan: Create new card component following same pattern
 */
