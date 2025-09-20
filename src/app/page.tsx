import React from 'react';
import Image from 'next/image';

const HomePage: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold text-blue-800 mb-6 leading-tight">
          Welcome to <span className="text-indigo-600">BookDepot Online</span>
        </h1>
        <p className="text-xl text-gray-700 mb-10 leading-relaxed">
          Your ultimate destination for discovering and purchasing a vast collection of books. Dive into new worlds, expand your knowledge, and find your next favorite read.
        </p>

        {/* You'll need to add an image to your public folder, e.g., public/bookshelf.jpg */}
        <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl mb-12">
          {/* Replace with a placeholder or actual image from your public folder */}
          <Image
            src="/b.jpg" // Make sure you have this image in your public folder!
            alt="Vast collection of books on shelves"
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 hover:scale-105"
          />
        </div>

        <section className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-blue-700 mb-3">Extensive Collection</h3>
            <p className="text-gray-600">
              Explore thousands of titles across all genres, from thrilling fiction to insightful non-fiction.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-blue-700 mb-3">Easy Shopping</h3>
            <p className="text-gray-600">
              Browse, select, and purchase your favorite books with a seamless and secure online experience.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-2xl font-bold text-blue-700 mb-3">Fast Delivery</h3>
            <p className="text-gray-600">
              Get your books delivered right to your doorstep, quickly and reliably.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;