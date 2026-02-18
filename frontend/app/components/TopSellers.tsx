'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import React, { useState } from 'react';
import BookCard from '@/app/components/BookCard';
import { Book } from '@/app/types/book.type';

const categories = ['Choose a genre', 'Business', 'Fiction', 'Horror', 'Adventure'];

interface Props {
  books: Book[];
}

const TopSellers: React.FC<Props> = ({ books }) => {
  const [selectedCategory, setSelectedCategory] = useState('Choose a genre');

  const filteredBooks = selectedCategory === 'Choose a genre' ? books : books.filter((book) => book.category === selectedCategory.toLowerCase());

  return (
    <div className="py-12 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <h2 className="text-4xl font-bold text-gray-800 relative inline-block">
          Top Sellers
          <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-yellow-400 rounded-full"></span>
        </h2>

        {/* Styled Select Filter */}
        <div className="relative">
          <select
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none border border-gray-200 bg-white rounded-xl px-6 py-3 pr-10 focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none shadow-sm cursor-pointer font-medium text-gray-700"
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={25}
        navigation={true}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        modules={[Pagination, Navigation]}
        className="pb-16"
      >
        {filteredBooks.map((book, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <BookCard book={book} canEdit={false} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TopSellers;
