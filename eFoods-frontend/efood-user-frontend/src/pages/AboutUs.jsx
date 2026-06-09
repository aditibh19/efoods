import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import UserNavBar from '../components/userNavBar';
import Footer from '../components/Footer';

const AboutUs = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="relative bg-[#18230F] min-h-screen text-white py-0 overflow-hidden" ref={aboutRef}>
      <UserNavBar />

      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#1F7D53] blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#255F38] blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <img
              src="/src/assets/efoods.png"
              alt="eFoods Logo"
              className="h-24 md:h-32 mb-8 md:mb-0"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 text-center md:text-right"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#1F7D53] to-[#255F38] bg-clip-text text-transparent">
              Our Story
            </h1>
            <div className="h-1 w-24 bg-[#1F7D53] rounded-full mx-auto md:ml-auto md:mr-0 mt-4"></div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Left */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#27391C] to-[#18230F] shadow-xl border border-[#255F38]/20">
            <h2 className="text-2xl font-semibold mb-6 text-[#1F7D53]">Who We Are</h2>
            <p className="text-gray-300 mb-6">
              eFoods was built to connect food lovers with their favorite meals quickly and easily.
            </p>
            <p className="text-gray-300">
              We focus on fast delivery, quality food, and a smooth user experience.
            </p>
          </div>

          {/* Right */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#27391C] to-[#18230F] shadow-xl border border-[#255F38]/20">
            <h2 className="text-2xl font-semibold mb-6 text-[#1F7D53]">Our Vision</h2>
            <p className="text-gray-300 mb-4">
              To make food delivery fast, reliable, and accessible everywhere.
            </p>
            <p className="text-gray-300">
              We aim to improve customer experience using modern technology.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-[#18230F]/50 rounded-lg">
            <p className="text-3xl text-[#1F7D53] font-bold">500+</p>
            <p className="text-gray-400">Restaurants</p>
          </div>
          <div className="p-4 bg-[#18230F]/50 rounded-lg">
            <p className="text-3xl text-[#1F7D53] font-bold">50k+</p>
            <p className="text-gray-400">Users</p>
          </div>
          <div className="p-4 bg-[#18230F]/50 rounded-lg">
            <p className="text-3xl text-[#1F7D53] font-bold">1M+</p>
            <p className="text-gray-400">Orders</p>
          </div>
          <div className="p-4 bg-[#18230F]/50 rounded-lg">
            <p className="text-3xl text-[#1F7D53] font-bold">30+</p>
            <p className="text-gray-400">Cities</p>
          </div>
        </div>

        {/* ABOUT DEVELOPER (REPLACED TEAM) */}
        <div className="mt-20 text-center p-10 rounded-2xl bg-gradient-to-r from-[#255F38] to-[#1F7D53] shadow-xl">
          <h2 className="text-3xl font-bold mb-4">About Developer</h2>
          <p className="text-xl font-semibold">Aditi Bhalla</p>
          <p className="text-gray-100 mt-3">
            Full Stack Developer of eFoods System
          </p>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-20 py-6 border-t border-[#255F38]/30 text-center text-gray-400 text-sm">
        © 2025 eFoods. All rights reserved.
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;