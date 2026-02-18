'use client';
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Banner = () => {
  return (
    <div className="relative min-h-[600px] flex items-center overflow-hidden bg-white px-6">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center gap-12 py-12">
        {/* Text Section */}
        <motion.div className="md:w-1/2 z-10" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-block px-4 py-1.5 mb-6 bg-yellow-100 text-yellow-700 font-bold text-sm rounded-full tracking-widest uppercase">Limited Edition</div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-8">
            Read More <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">Grow More.</span>
          </h1>
          <p className="text-gray-500 text-xl mb-10 max-w-lg leading-relaxed">Discover the stories that shape the future. From business moguls to fictional worlds, we have it all.</p>
          <div className="flex gap-4">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all hover:-translate-y-1">Start Reading</button>
            <button className="border-2 border-gray-200 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">View Catalog</button>
          </div>
        </motion.div>

        {/* Image Section with Geometric Background */}
        <motion.div className="md:w-1/2 relative" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-yellow-400/10 rounded-[40px] rotate-12 -z-10"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-yellow-200 rounded-[40px] -rotate-6 -z-10"></div>
          <Image src="/assets/banner.png" alt="banner" width={600} height={500} className="relative z-10 drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-700" />
        </motion.div>
      </div>
    </div>
  );
};
export default Banner;
