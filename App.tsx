import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ListingPage from './components/ListingPage';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow">
        <ListingPage />
      </main>
      <Footer />
    </div>
  );
}