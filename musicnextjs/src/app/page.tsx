import Image from "next/image";
import FeaturedCourses from "@/components/FeaturedCorses";
import WhyChooseUS from "@/components/WhyChooseUS";
import HeroSection from "@/components/HeroSection";
import TestimonialCard from "@/components/TestimonialCard";
import UpcomingWebinars from "@/components/upcomingwebinar";
import { AnimatedTool } from "@/components/animatedtoolTip";



export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased">
      <HeroSection />
     <FeaturedCourses />
      <WhyChooseUS />
      <TestimonialCard />
      < UpcomingWebinars/>
      <AnimatedTool/>
    </main>
  );
}   