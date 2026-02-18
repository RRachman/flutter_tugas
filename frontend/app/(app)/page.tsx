import Banner from '@/app/components/Banner';
import TopSellers from '@/app/components/TopSellers';
import Recommended from '@/app/components/Recommended';

export const metadata = {
  title: 'Book Store',
  description: 'Home page',
};

export default async function Home() {
  // GANTI localhost JADI backend
  const response = await fetch(`http://backend:8081/api/home-books`, {
    cache: 'no-store',
  });

  const result = await response.json();
  const { recommended_books, top_seller_books } = result.data;

  return (
    <>
      <Banner />
      <TopSellers books={top_seller_books} />
      <Recommended books={recommended_books} />
    </>
  );
}
