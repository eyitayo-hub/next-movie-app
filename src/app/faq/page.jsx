"use client";
import { useState } from "react";
const faqs = [
  {
    question: "What is UX design?",
    answer:
      "Ux designs stands for User Experience design.It is the process of designing digital or physical productsthat are easy to use,intuitive,and enjoyable for te user",
  },
  {
    question: "What are the key principles of Ux design?",
    answer:
      "Ux designs stands for User Experience design.It is the process of designing digital or physical productsthat are easy to use,intuitive,and enjoyable for te user",
  },
  {
    question: "What is the difference between Ux and UI design?",
    answer:
      "Ux designs stands for User Experience design.It is the process of designing digital or physical productsthat are easy to use,intuitive,and enjoyable for te user",
  },
  {
    question: "What is a wireframe?",
    answer:
      "Ux designs stands for User Experience design.It is the process of designing digital or physical productsthat are easy to use,intuitive,and enjoyable for te user",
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
      <h1 className="text-3xl underline text-black font-bold mb-6 text-center">
        Frequently Asked Questions
      </h1>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border rounded-none p-4 cursor-pointer bg-[#F9F5F2] hover:text-gray-300
 transition"
          onClick={() => toggleFAQ(index)}
        >
          <h3 className="text-ig font-semibold text gray-800 mb-2 flex justify-between items-center w-full">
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
