"use client";
import { BackgroundGradient } from "./ui/background-gradient";
import { featuredCourses } from "./Data/courses";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export default function FeaturedCourses() {
  return (
    <div className="relative py-20 px-6 min-h-screen">
      {/* Animated gradient background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ backgroundPosition: "0 50%" }}
          animate={{ backgroundPosition: ["0, 50%", "100% 50%", "0 50%"] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
          style={{ backgroundSize: "400% 400%" }}
          className="absolute inset-0 rounded-3xl opacity-40 blur-3xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_farthest-side_at_0_100%,#00ccb1,transparent),radial-gradient(circle_farthest-side_at_100%_0,#7b61ff,transparent),radial-gradient(circle_farthest-side_at_100%_100%,#ffc414,transparent),radial-gradient(circle_farthest-side_at_0_0,#1ca0fb,#141316)]" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 pt-32">
         <h2 
            className="text-base text-teal-600 font-semibold tracking-[0.125em] uppercase"
          >
            FEATURED COURSES
          </h2>
          
          <p className="mt-3 text-4xl md:text-5xl font-bold text-white">
            Learn With the Best
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <BackgroundGradient
              key={course.id}
              containerClassName="rounded-3xl p-[2px]"
              animate={true}
            >
              <div className="bg-zinc-950 border border-zinc-800 rounded-[22px] overflow-hidden h-full flex flex-col hover:border-teal-500/30 transition-all duration-300">
                
                {/* Course Image */}
                <div className="relative h-52 w-full bg-zinc-900">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-teal-400 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-zinc-400 text-[15px] leading-relaxed flex-1">
                    {course.description}
                  </p>

                  <div className="mt-8 flex items-center justify-between">
                    <div>
                      <p className="text-emerald-400 font-semibold text-xl">
                        ${course.price}
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">
                        by {course.instructor}
                      </p>
                    </div>

                    <Link href={`/courses/${course.slug}`}>
                      <button className="px-6 py-2.5 text-sm font-medium border border-teal-400/50 hover:bg-teal-500/10 text-teal-400 rounded-full transition-all">
                        Learn More
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </BackgroundGradient>
          ))}
        </div>
      </div>
    </div>
  );
}