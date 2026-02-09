import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  Star,
  Heart,
  HelpCircle,
} from 'lucide-react';
import ScrollAnimatedSection from './ScrollAnimatedSection';
import { useStaggeredAnimation } from '../hooks/useScrollAnimation';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { elementRef: faqRef, visibleItems } = useStaggeredAnimation(6, 100);

  const faqs = [
    {
      question: 'How early should I order?',
      answer:
        'At least 1-2 days in advance to ensure we can prepare your perfect cake with all the love and attention it deserves.',
      icon: '⏰',
    },
    {
      question: 'Do you deliver?',
      answer:
        'No, we operate on a pickup-only basis from our home bakery. This ensures your cake arrives in perfect condition!',
      icon: '🚗',
    },
    {
      question: 'Where is pickup?',
      answer:
        'Vrundavan Park-2, Satyam Banglow, Opp. S.T. Division, Mahidairy Street, Lathi Road, Amreli',
      icon: '📍',
    },
    {
      question: 'How do I pay?',
      answer:
        'We accept UPI, Paytm, or cash upon pickup. Payment is due when you collect your delicious order.',
      icon: '💳',
    },
    {
      question: 'Can I customize my cake?',
      answer:
        "Absolutely! We specialize in custom designs for all our products. Share your vision with us and we'll bring it to life.",
      icon: '🎨',
    },
    {
      question: 'What flavors and varieties do you offer?',
      answer:
        'We offer a wide variety of flavors including chocolate, vanilla, strawberry, butterscotch, and many more. Special flavors and custom varieties are available upon request!',
      icon: '🍰',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-white via-pink-50/30 to-purple-50/40 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-br from-purple-200/15 to-indigo-200/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-xl animate-bounce delay-500"></div>

        {/* Floating decorative elements */}
        <Sparkles className="absolute top-32 left-1/3 w-6 h-6 text-pink-300/60 animate-spin" />
        <Star className="absolute top-52 right-1/4 w-5 h-5 text-purple-300/60 animate-pulse" />
        <Heart className="absolute bottom-32 left-1/2 w-4 h-4 text-rose-300/60 animate-bounce" />
        <HelpCircle className="absolute top-1/3 right-1/3 w-5 h-5 text-indigo-300/50 animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <ScrollAnimatedSection animationType="slideUp" className="text-center mb-16">
          <div className="relative">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                Frequently Asked{' '}
              </span>
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent relative">
                Questions
                <Sparkles className="absolute -top-2 -right-8 w-6 h-6 text-pink-400 animate-spin" />
                <Star className="absolute -bottom-1 -left-6 w-4 h-4 text-purple-400 animate-pulse" />
              </span>
            </h2>

            {/* Decorative line */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-20"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent w-20"></div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>
              <p className="text-xl text-gray-700 relative z-10 font-medium">
                Got questions? We've got answers! Here's everything you need to
                know about ordering from
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                  {' '}
                  Cloud Cake
                </span>
                .
              </p>
            </div>
          </div>
        </ScrollAnimatedSection>

        {/* Enhanced FAQ Items */}
        <div ref={faqRef} className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`mb-6 group relative transition-all duration-700 ease-out ${
                visibleItems.has(index) 
                  ? 'opacity-100 transform translate-y-0 scale-100' 
                  : 'opacity-0 transform translate-y-8 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Glow effect behind FAQ item */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-600/10 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"></div>

              {/* Main FAQ container */}
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/30 group-hover:border-pink-200/50 ${
                visibleItems.has(index) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-50/30 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-50/30 to-transparent rounded-full"></div>

                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gradient-to-r hover:from-pink-50/50 hover:to-purple-50/50 rounded-3xl transition-all duration-300 group/btn relative z-10"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Enhanced Icon */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-3 shadow-md border border-pink-200/50 group-hover/btn:from-pink-200 group-hover/btn:to-purple-200 transition-all duration-300 group-hover/btn:scale-110">
                        <span className="text-2xl">{faq.icon}</span>
                      </div>
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                    </div>

                    {/* Question Text */}
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover/btn:text-pink-600 transition-colors duration-300">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Enhanced Chevron */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl p-2 shadow-sm border border-pink-200/50 group-hover/btn:from-pink-200 group-hover/btn:to-rose-200 transition-all duration-300">
                      {openIndex === index ? (
                        <ChevronUp className="w-5 h-5 text-pink-500 group-hover/btn:text-pink-600 transition-all duration-300 group-hover/btn:scale-110" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-pink-500 group-hover/btn:text-pink-600 transition-all duration-300 group-hover/btn:scale-110" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Enhanced Answer Section */}
                {openIndex === index && (
                  <div className="px-8 pb-6 relative z-10">
                    <div className="relative">
                      {/* Answer background */}
                      <div className="bg-gradient-to-r from-pink-50/50 to-purple-50/50 rounded-2xl p-6 border border-pink-100/50 shadow-inner backdrop-blur-sm relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>
                        <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full"></div>

                        {/* Answer text */}
                        <p className="text-gray-700 leading-relaxed text-base md:text-lg relative z-10 font-medium animate-in slide-in-from-top duration-500">
                          {faq.answer}
                        </p>

                        {/* Floating sparkle */}
                        <Sparkles className="absolute top-2 right-2 w-4 h-4 text-pink-400/60 animate-pulse" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-3xl border border-transparent bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <ScrollAnimatedSection animationType="glow" delay={600} className="text-center mt-16">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-600/10 rounded-3xl blur-lg"></div>
            <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/30 max-w-2xl mx-auto">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <Star className="w-6 h-6 text-yellow-500 animate-pulse" />
                  <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Still have questions?
                  </h3>
                  <Sparkles className="w-6 h-6 text-pink-500 animate-spin" />
                </div>

                <p className="text-gray-700 mb-6 font-medium">
                  We're here to help! Contact us directly and we'll be happy to
                  assist you.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex items-center space-x-2 text-pink-600 font-semibold">
                    <Heart className="w-5 h-5 animate-pulse" />
                    <span>Personal Service</span>
                  </div>
                  <div className="flex items-center space-x-2 text-purple-600 font-semibold">
                    <Star className="w-5 h-5 animate-pulse delay-300" />
                    <span>Quick Response</span>
                  </div>
                  <div className="flex items-center space-x-2 text-rose-600 font-semibold">
                    <Sparkles className="w-5 h-5 animate-spin" />
                    <span>Expert Advice</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimatedSection>
      </div>
    </section>
  );
};

export default FAQ;
