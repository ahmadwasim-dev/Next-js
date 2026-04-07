"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import { div } from "framer-motion/client";
const musiccontent = [
{
  title: "Ensemble Collaboration",
  description:
    "Play together in perfect harmony with fellow students and instructors. Collaborate on sheet music, share practice recordings, and refine your technique through collective feedback. Our platform helps you coordinate rehearsals and master your performance.",
},
{
  title: "Live Progress Tracking",
  description:
    "See your musical growth as it happens. With our dashboard, you can track practice hours, monitor curriculum milestones, and get instant feedback on your assignments. Say goodbye to messy practice logs and embrace the clarity of real-time progress.",
},
{
  title: "Professional Studio Quality",
  description:
    "Record and store your performances with high-fidelity audio tools and secure cloud storage. Rest easy knowing your creative portfolio is backed up and protected, allowing you to focus on perfecting your sound without compromise.",
}
];

export default function WhyChooseUS() {
  return (
<div>  
    <StickyScroll content={musiccontent} />
</div>
  )
}