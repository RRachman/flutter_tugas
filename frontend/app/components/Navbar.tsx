'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { HiMiniBars3CenterLeft, HiOutlineHeart, HiOutlineShoppingCart } from 'react-icons/hi2';
import { IoSearchOutline } from 'react-icons/io5';
import { HiOutlineUser } from 'react-icons/hi';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const currentUser = useMemo(() => session?.user, [session]);
  const cartItems = useSelector((state: any) => state.cart.cartItems);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <div className="absolute inset-0 bg-white/70 backdrop-blur-md border-b border-gray-100 shadow-sm"></div>
      <nav className="relative max-w-screen-2xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left Side: Brand & Search */}
        <div className="flex items-center gap-8">
          <Link href="/" className="hover:rotate-180 transition-transform duration-500">
            <HiMiniBars3CenterLeft className="size-7 text-gray-800" />
          </Link>

          <div className="relative group hidden sm:block">
            <IoSearchOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-500 transition-colors" />
            <input
              type="text"
              placeholder="Find your next favorite book..."
              className="bg-gray-100/50 w-80 pl-11 pr-4 py-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:bg-white transition-all border border-transparent"
            />
          </div>
        </div>

        {/* Right Side: Icons & Profile */}
        <div className="flex items-center gap-6">
          <Link href="/books" className="font-semibold text-gray-700 hover:text-yellow-600 transition-colors">
            Shop
          </Link>

          <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
            {currentUser ? (
              <div className="relative">
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center">
                  <Image src="/assets/avatar.png" alt="User" width={35} height={35} className="rounded-full ring-2 ring-yellow-400 p-0.5 hover:scale-110 transition-transform" />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
                    <Link href="/orders" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50">
                      My Orders
                    </Link>
                    {currentUser.is_admin && (
                      <Link href="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-yellow-50">
                        Dashboard
                      </Link>
                    )}
                    <button onClick={() => signOut()} className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-50">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <HiOutlineUser className="size-6 text-gray-700" />
              </Link>
            )}

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <HiOutlineHeart className="size-6 text-gray-700" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <Link href="/cart" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-yellow-200 transition-all active:scale-95">
              <HiOutlineShoppingCart className="size-5" />
              <span className="bg-white px-2 py-0.5 rounded-lg text-xs">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
