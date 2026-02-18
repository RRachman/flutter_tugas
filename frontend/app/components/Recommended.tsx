'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import BookCard from '@/app/components/BookCard';
import { Book } from '@/app/types/book.type';

interface Props {
  books: Book[];
}

const Recommended: React.FC<Props> = ({ books }) => {
  return (
    <div className="py-20 bg-gray-50 px-4 rounded-3xl">
      <h2 className="text-4xl font-bold mb-10 text-center text-gray-800">
        Recommended <span className="text-yellow-500">For you</span>
      </h2>

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        navigation={true}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        modules={[Pagination, Navigation]}
        className="px-4"
      >
        {books.map((book, index) => (
          <SwiperSlide key={index}>
            <div className="p-2 transition-transform duration-300 hover:-translate-y-2">
              <BookCard book={book} canEdit={false} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Recommended;
