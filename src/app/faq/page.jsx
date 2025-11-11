"use client";
import { useState } from "react";
const faqs = [
  {
    question: "What is Notflix?",
    answer:
      "Notflix is a movie and TV streaming platform where you can watch thousands of films, series, and documentaries anytime, anywhere, on any device.",
  },
  {
    question: "How much does Notflix cost?",
    answer:
      "Notflix offers flexible subscription plans to suit your needs. You can start with a free trial, then choose from monthly or yearly plans depending on your preferences.",
  },
  {
    question: "Can I download movies to watch offline?",
    answer:
      "Yes! With Notflix, you can download selected movies and TV shows to your device and watch them offline without an internet connection.",
  },
  {
    question: "Does Notflix have ads?",
    answer:
      "No, Notflix provides an ad-free viewing experience for all premium subscribers, so you can enjoy your favorite shows without interruptions.",
  },
  {
    question: "Can I watch Notflix on multiple devices?",
    answer:
      "Absolutely! You can stream on phones, tablets, laptops, and smart TVs. Some plans even allow multiple users to stream simultaneously.",
  },
];

export default function FAQPage() {
  const [openIndex, setOPenIndex] = useState(null);
  const toggleFAQ = (index) => {
    setOPenIndex(openIndex === index ? null : index);
  };
  return (
    <div
      className="max-w-3xl mx-auto
    p-6 space-y-4"
    >
      <h1 className="text-3xl underline text-shadow-red-600 font-extrabold mb-6 text-center">
        Frequently Asked Questions
      </h1>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border rounded-none p-4 cursor-pointer bg-blue hover:text-gray-300
 transition"
          onClick={() => toggleFAQ(index)}
        >
          <h3 className="text-ig font-semibold text gray-800 mb-2 flex justify-between items-center w-full text-red-700">
            {faq.question}
            <span className="text-xl">
              {openIndex === index ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-up-icon lucide-arrow-up"
                >
                  <path d="m5 12 7-7 7 7" />
                  <path d="M12 19V5" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-arrow-down-icon lucide-arrow-down"
                >
                  <path d="M12 5v14" />
                  <path d="m19 12-7 7-7-7" />
                </svg>
              )}
            </span>
          </h3>
          {openIndex === index && <p className="text-gray-600">{faq.answer}</p>}
        </div>
      ))}
    </div>
  );
}
