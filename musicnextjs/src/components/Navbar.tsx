"use client";

import React, { useState } from "react";
import { HoveredLink, Menu, MenuItem } from "./ui/navbar-menu";
import { cn } from "../lib/utils";

export default function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={cn("fixed top-10 left-1/2 -translate-x-1/2 z-50", className)}>
      <Menu setActive={setActive}>
        {/* Main Pill Container - Adjusted padding and border to match image */}
        <div className="flex items-center bg-black/90 rounded-full px-3 py-2 shadow-2xl border border-zinc-800/80 backdrop-blur-sm">
          
          {/* Circular Logo - "z" style from image */}
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <span className="text-black font-bold text-lg">ad</span>
          </div>

          {/* First Vertical Divider */}
          <div className="h-6 w-[1px] bg-zinc-800 mx-4" />

          {/* Menu Items Container */}
          <div className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            
            <MenuItem
              setActive={setActive}
              active={active}
              item="Home"
            >
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/">Homepage</HoveredLink>
                <HoveredLink href="/about">About Us</HoveredLink>
                <HoveredLink href="/services">Our Services</HoveredLink>
                <HoveredLink href="/gallery">Gallery</HoveredLink>
              </div>
            </MenuItem>

            <MenuItem
              setActive={setActive}
              active={active}
              item="Our Courses"
            >
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/courses">All Courses</HoveredLink>
                <HoveredLink href="/courses/basic">Basic Music Theory</HoveredLink>
                <HoveredLink href="/courses/advanced">Advanced Composition</HoveredLink>
                <HoveredLink href="/courses/production">Music Production</HoveredLink>
                <HoveredLink href="/courses/songwriting">Song Writing</HoveredLink>
              </div>
            </MenuItem>

            {/* Second Vertical Divider (to separate main links from secondary links/actions) */}
            <div className="h-6 w-[1px] bg-zinc-800 mx-2" />

            <MenuItem
              setActive={setActive}
              active={active}
              item="Contact Us"
            >
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/contact">Contact Form</HoveredLink>
                <HoveredLink href="/support">Customer Support</HoveredLink>
                <HoveredLink href="/location">Our Location</HoveredLink>
                <HoveredLink href="/faq">FAQs</HoveredLink>
              </div>
            </MenuItem>

            {/* Third Vertical Divider - Matches the right-side section of the image */}
            <div className="h-6 w-[1px] bg-zinc-800 mx-2" />
            
            {/* Placeholder for the "Moon" section from the image to maintain symmetry */}
            <div className="pr-2">
               <span className="text-zinc-500 hover:text-white transition-colors cursor-pointer">Mode</span>
            </div>
          </div>
        </div>
      </Menu>
    </div>
  );
}