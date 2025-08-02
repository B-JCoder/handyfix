"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What areas do you serve in St. Louis?",
      answer:
        "We serve St. Louis and surrounding areas including Clayton, University City, Webster Groves, Kirkwood, Brentwood, and other nearby communities. Contact us to confirm service availability in your specific location.",
    },
    {
      question: "Do you provide free estimates?",
      answer:
        "Yes! We provide free, no-obligation estimates for all our services. We'll assess your project and provide a detailed quote with transparent pricing before any work begins.",
    },
    {
      question: "Are you licensed and insured?",
      answer:
        "Absolutely. HandyFix LLC is fully licensed and insured for your protection and peace of mind. We carry both liability insurance and workers' compensation coverage.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on the scope and complexity of work. Small repairs may take a few hours, while larger renovations can take several days to weeks. We'll provide a realistic timeline during your consultation.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, checks, and all major credit cards. For larger projects, we can discuss payment plans and scheduling to accommodate your budget.",
    },
    {
      question: "Do you clean up after completing the work?",
      answer:
        "Yes, we always clean up our work area and remove any debris or materials. We believe in leaving your home cleaner than we found it.",
    },
    {
      question: "Can you help with emergency repairs?",
      answer:
        "We understand that some repairs can't wait. Contact us for urgent issues, and we'll do our best to accommodate emergency situations, especially for safety-related concerns.",
    },
    {
      question: "Do you offer warranties on your work?",
      answer:
        "Yes, we stand behind our work with warranties that vary by service type. We'll discuss specific warranty terms for your project during the consultation.",
    },
    {
      question: "Can you work with my existing contractor or designer?",
      answer:
        "We're happy to collaborate with other professionals on your project. Good communication and teamwork ensure the best results for our clients.",
    },
    {
      question: "What should I do to prepare for your visit?",
      answer:
        "Clear the work area of personal items and ensure easy access to the project location. We'll discuss any specific preparation needs during our initial consultation.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Find answers to common questions about our services and process.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/50 backdrop-blur-sm border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-black pr-4">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="text-gray-500 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-gray-500 flex-shrink-0" size={20} />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="tel:+13147842121"
            className="inline-flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors"
          >
            <span>Call us at (314) 784-2121</span>
          </a>
        </div>
      </div>
    </section>
  )
}
