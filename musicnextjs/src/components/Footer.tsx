"use client";
import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">MusicSchool</h3>
            <p className="text-gray-400 text-sm">
              Discover the art of music with our comprehensive courses and expert instructors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
              <li><Link href="/courses" className="text-gray-400 hover:text-white transition">Courses</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-semibold mb-4">Courses</h4>
            <ul className="space-y-2">
              <li><Link href="/courses/basic" className="text-gray-400 hover:text-white transition">Music Theory</Link></li>
              <li><Link href="/courses/advanced" className="text-gray-400 hover:text-white transition">Composition</Link></li>
              <li><Link href="/courses/production" className="text-gray-400 hover:text-white transition">Production</Link></li>
              <li><Link href="/courses/songwriting" className="text-gray-400 hover:text-white transition">Song Writing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Email: info@musicschool.com</li>
              <li className="text-gray-400 text-sm">Phone: +1 (555) 123-4567</li>
              <li className="text-gray-400 text-sm">Address: 123 Music Lane, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 MusicSchool. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">Terms of Service</Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
