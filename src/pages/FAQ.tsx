import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    {
      question: "Are your recipes suitable for beginners?",
      answer: "Absolutely! We label each recipe with a difficulty level (Easy, Medium, Hard). Our 'Easy' recipes are specifically designed for beginners with step-by-step instructions and common ingredients."
    },
    {
      question: "Can I use your photos on my own blog?",
      answer: "Our photos are copyrighted material. If you'd like to use them, please contact us for licensing information. Generally, we allow sharing with proper credit and a link back to the original recipe."
    },
    {
      question: "How do you calculate nutritional information?",
      answer: "Nutritional data is calculated using a third-party database based on the specific ingredients and quantities listed. Please note that these are estimates and can vary based on the brands you use."
    },
    {
      question: "Do you offer meal planning services?",
      answer: "Currently, we offer free weekly meal plans through our newsletter. We are working on a more comprehensive meal planning tool for our subscribers, coming soon!"
    },
    {
      question: "How can I submit my own recipe?",
      answer: "We love hearing from our community! You can send your recipe ideas through our contact form. While we can't publish every submission, our editorial team reviews all of them for potential features."
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-fafafa dark:bg-[#121212] min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-dark dark:text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-500 dark:text-gray-400">Everything you need to know about FoodieVerse recipes and community.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white dark:bg-[#1e1e1e] rounded border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#2a2a2a] transition-colors"
              >
                <span className="text-lg font-bold text-dark dark:text-white">{faq.question}</span>
                {openIndex === idx ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-gray-400 dark:text-gray-500" />}
              </button>
              {openIndex === idx && (
                <div className="px-8 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

