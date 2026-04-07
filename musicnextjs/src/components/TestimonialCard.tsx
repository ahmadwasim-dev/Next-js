"use client";
import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
const musicSchoolTestimonials = [
  {
    quote: 'Joining the music school transformed my understanding of music and helped me to truly discover my own sound. The instructors are world-class!',
    name: 'Alex Johnson',
    title: 'Guitar Student',
  },
  {
    quote: 'The personalized attention I received here is unmatched. I went from barely knowing chords to composing my own pieces in just six months.',
    name: 'Sarah Chen',
    title: 'Piano Student',
  },
  {
    quote: 'As a vocalist, finding a coach who understands my range was vital. The faculty here doesn’t just teach; they inspire you to find your voice.',
    name: 'Marcus Thorne',
    title: 'Vocal Student',
  },
  {
    quote: 'The community atmosphere is incredible. I’ve met so many talented people and even started a jazz quartet with my fellow classmates!',
    name: 'Elena Rodriguez',
    title: 'Saxophone Student',
  },
  {
    quote: 'The curriculum is deep but accessible. I finally understand music theory in a way that actually applies to my drumming and rhythm.',
    name: 'David Kim',
    title: 'Percussion Student',
  },
  {
    quote: 'I love the flexible scheduling and the high-quality recording facilities. It’s the perfect environment for any aspiring professional musician.',
    name: 'Jessica Wu',
    title: 'Violin Student',
  },
  {
    quote: 'The instructors bring real-world industry experience to every lesson. It’s not just about playing an instrument; it’s about making a career.',
    name: 'Ryan Miller',
    title: 'Music Production Student',
  },
  {
    quote: 'Every lesson is a new adventure. The passion these teachers have for music is infectious and makes practicing something I look forward to.',
    name: 'Maya Patel',
    title: 'Cello Student',
  },
  {
    quote: 'Finding this school was a turning point for my confidence. The regular recital opportunities helped me overcome stage fright and love performing.',
    name: 'Leo Fontaine',
    title: 'Flute Student',
  },
  {
    quote: 'Whether you are a beginner or advanced, there is always something new to learn here. The technical exercises and creative freedom are perfectly balanced.',
    name: 'Chloe Simmons',
    title: 'Bass Guitar Student',
  }
];


export default function TestimonialCard(){
    return(
        <div className="h-[40rem] w-full bg-black bg-grid-white/[0.2]
        relative flex flex-col items-center justify-center overflow-hidden py-15">
  <h2 className="text-3xl font-bold text-center mb-8 z-10">
    Hear our Harmony: Voices of success
  </h2>
  <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
    <div className="w-full max-w-6xl">
                <InfiniteMovingCards
        items={musicSchoolTestimonials}
        direction="right"
        speed="slow"
      />
            </div>
        </div>
        </div>
    )
}