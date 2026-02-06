import React from 'react';
import { MapPin, Image as ImageIcon, LayoutTemplate, Waves, Dumbbell, Flower2, Users, CheckCircle2 } from 'lucide-react';

const ListingPage = () => {
  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "name": "Calle Centrale Condominium",
    "description": "Modern Urban Living in Mandaluyong City featuring smart home features and sustainable architecture.",
    "image": ["https://picsum.photos/800/600", "https://picsum.photos/801/600"],
    "offers": {
      "@type": "Offer",
      "price": "3500000",
      "priceCurrency": "PHP",
      "availability": "https://schema.org/PreSale"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mandaluyong City",
      "addressRegion": "Metro Manila",
      "addressCountry": "PH"
    }
  };

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* JSON-LD Injection */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex text-sm text-gray-500 mb-6 overflow-x-auto whitespace-nowrap">
        <a href="#" className="hover:text-orange-500">Home</a>
        <span className="mx-2">&gt;</span>
        <a href="#" className="hover:text-orange-500">Condos</a>
        <span className="mx-2">&gt;</span>
        <span className="text-gray-900 font-medium">Calle Centrale</span>
      </nav>

      {/* Header Title */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
          Calle Centrale Condominium for Sale in Mandaluyong City – Modern Urban Living
        </h1>
        <div className="flex items-center text-gray-500 mt-2">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span>Mandaluyong City, Metro Manila</span>
        </div>
      </header>

      {/* Gallery Section */}
      <section aria-label="Image Gallery" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden group">
          <img 
            src="https://picsum.photos/800/600" 
            alt="Calle Centrale Building Exterior" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden group">
          <img 
            src="https://picsum.photos/801/600" 
            alt="Calle Centrale Interior Living Room" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          <div className="absolute bottom-4 right-4 flex space-x-3">
             <button className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-lg font-medium text-sm hover:bg-white flex items-center shadow-lg transition-all">
              <ImageIcon className="w-4 h-4 mr-2" />
              View All Photos
            </button>
             <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-orange-600 flex items-center shadow-lg transition-all">
              <LayoutTemplate className="w-4 h-4 mr-2" />
              Floor Plan
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Details & Info */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Price & Units Highlight Box (SEO Friendly: prominent key info) */}
          <section aria-label="Listing Summary" className="bg-[#F9F9F7] rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-start gap-8 border border-gray-100">
            <div>
              <h2 className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-1">Starting Price</h2>
              <p className="text-3xl font-bold text-gray-900">₱3,500,000</p>
            </div>
            <div className="hidden sm:block h-12 w-px bg-gray-300"></div>
            <div>
              <h2 className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-1">Units</h2>
              <p className="text-3xl font-bold text-gray-900">250</p>
            </div>
          </section>

          {/* Amenities Section */}
          <section aria-label="Amenities">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-50 p-3 rounded-lg mr-4">
                  <Waves className="w-6 h-6 text-gray-700" />
                </div>
                <span className="font-medium text-gray-900">Swimming Pool</span>
              </div>
              <div className="flex items-center p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-50 p-3 rounded-lg mr-4">
                  <Dumbbell className="w-6 h-6 text-gray-700" />
                </div>
                <span className="font-medium text-gray-900">Fitness Center</span>
              </div>
              <div className="flex items-center p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-50 p-3 rounded-lg mr-4">
                  <Flower2 className="w-6 h-6 text-gray-700" />
                </div>
                <span className="font-medium text-gray-900">Sky Garden</span>
              </div>
              <div className="flex items-center p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-gray-50 p-3 rounded-lg mr-4">
                  <Users className="w-6 h-6 text-gray-700" />
                </div>
                <span className="font-medium text-gray-900">Coworking Space</span>
              </div>
            </div>
          </section>

          {/* Available Units Table */}
          <section aria-label="Available Units">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Units</h2>
            <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F9F9F7] text-gray-700 font-semibold">
                    <tr>
                      <th className="py-4 px-6 border-b border-gray-200">Unit Type</th>
                      <th className="py-4 px-6 border-b border-gray-200">Size</th>
                      <th className="py-4 px-6 border-b border-gray-200">Price Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">Condominium Unit</td>
                      <td className="py-4 px-6 text-gray-600">30 - 35 sqm</td>
                      <td className="py-4 px-6 text-gray-900 font-medium">₱2.5M - ₱3.5M</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">Condominium Unit</td>
                      <td className="py-4 px-6 text-gray-600">45 - 52 sqm</td>
                      <td className="py-4 px-6 text-gray-900 font-medium">₱4.5M - ₱5.7M</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">Corner Condominium</td>
                      <td className="py-4 px-6 text-gray-600">50 - 55 sqm</td>
                      <td className="py-4 px-6 text-gray-900 font-medium">₱5.2M - ₱6.8M</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Description Section */}
          <section aria-labelledby="project-overview">
            <h2 id="project-overview" className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
            <div className="text-gray-600 space-y-4 leading-relaxed">
              <p>
                Calle Centrale Condominium for Sale in Mandaluyong City – Modern Urban Living. Discover quality features and amenities: Calle Centrale offers a unique blend of urban convenience and serene living. A project developed with international standards in mind, ensuring a comfortable home for you and your family.
              </p>
              <p>
                Designed for the modern professional, Calle Centrale offers a sanctuary in the middle of the bustling city. With smart home features, sustainable architecture, and a community-centric design, it sets a new standard for urban living.
              </p>
            </div>
          </section>

          {/* Features List */}
          <section aria-labelledby="why-choose">
            <h2 id="why-choose" className="text-2xl font-bold text-gray-900 mb-4">Why Choose Calle Centrale</h2>
            <ul className="space-y-4">
              {[
                "Featured Amenities - Experience premium community living with integrated spaces designed for relaxation and productivity.",
                "Fitness Center - State-of-the-art gym equipment and spacious areas for yoga and wellness activities.",
                "Sky Garden - Lush greenery and panoramic views providing a perfect escape from the city noise.",
                "Coworking Space - Modern, fiber-internet ready workspaces for the remote working professional."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mt-1 mr-3 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Location Info */}
          <section aria-labelledby="location-benefits">
            <h2 id="location-benefits" className="text-2xl font-bold text-gray-900 mb-4">Location Benefits</h2>
            <p className="text-gray-600 leading-relaxed">
              Strategically located in the heart of Mandaluyong, giving you easy access to major business districts like Ortigas, Makati, and BGC. Near top-tier hospitals, shopping malls, and educational institutions.
            </p>
          </section>

        </div>

        {/* Right Column: Sticky Sidebar Form */}
        <aside className="lg:col-span-1 space-y-8">
          
          <div className="bg-orange-500 rounded-xl p-6 text-white shadow-xl sticky top-24">
            <h3 className="text-2xl font-bold mb-2">Inquire Now</h3>
            <p className="text-orange-100 text-sm mb-6">
              Get the latest updates and exclusive offers.
            </p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="sr-only">Name</label>
                <input 
                  id="name"
                  type="text" 
                  placeholder="Name" 
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input 
                  id="email"
                  type="email" 
                  placeholder="Email" 
                  required
                  className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Phone Number</label>
                <input 
                  id="phone"
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea 
                  id="message"
                  placeholder="I am interested in Calle Centrale..." 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white resize-none transition-shadow"
                ></textarea>
              </div>
              
              <button type="submit" className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 rounded-lg transition-colors shadow-md">
                Send Inquiry
              </button>

              <div className="text-xs text-orange-100 mt-4 space-y-2">
                <div className="flex items-start">
                  <input id="consent1" type="checkbox" className="mt-1 mr-2 accent-gray-900" defaultChecked />
                  <label htmlFor="consent1">I agree to the Terms of Service and Privacy Policy</label>
                </div>
                <div className="flex items-start">
                  <input id="consent2" type="checkbox" className="mt-1 mr-2 accent-gray-900" defaultChecked />
                  <label htmlFor="consent2">I agree to receive marketing updates from Ohmyhome</label>
                </div>
              </div>
            </form>
          </div>

          {/* Map removed as requested */}

        </aside>
      </div>
    </article>
  );
};

export default ListingPage;