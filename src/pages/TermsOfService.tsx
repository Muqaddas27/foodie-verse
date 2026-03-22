import React from 'react';

export default function TermsOfService() {
  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-[#1e1e1e] p-12 rounded shadow-sm border border-gray-100 dark:border-gray-800">
          <h1 className="text-4xl font-display font-bold text-dark dark:text-white mb-8">Terms of Service</h1>
          <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 space-y-6">
            <p>Last Updated: March 17, 2024</p>
            <p>
              By accessing and using FoodieVerse, you agree to comply with and be bound by the following terms and conditions of use.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">1. Acceptance of Terms</h2>
            <p>
              The services that FoodieVerse provides to you are subject to the following Terms of Service ("TOS"). FoodieVerse reserves the right to update the TOS at any time without notice to you.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">2. Description of Service</h2>
            <p>
              FoodieVerse provides users with access to a rich collection of resources, including recipes, cooking tips, and culinary inspiration.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">3. User Conduct</h2>
            <p>
              You agree to use the website only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else's use and enjoyment of the website.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">4. Intellectual Property</h2>
            <p>
              All content included on this site, such as text, graphics, logos, button icons, images, and software, is the property of FoodieVerse or its content suppliers and protected by international copyright laws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

