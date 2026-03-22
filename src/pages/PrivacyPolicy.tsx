import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-[#1e1e1e] p-12 rounded shadow-sm border border-gray-100 dark:border-gray-800">
          <h1 className="text-4xl font-display font-bold text-dark dark:text-white mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 space-y-6">
            <p>Last Updated: March 17, 2024</p>
            <p>
              At FoodieVerse, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, such as when you subscribe to our newsletter, leave a comment, or contact us. This may include your name, email address, and any other information you choose to provide.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to personalize your experience on our website.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">3. Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to track the activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
            <h2 className="text-2xl font-display font-bold text-dark dark:text-white mt-8">4. Data Security</h2>
            <p>
              The security of your data is important to us, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

