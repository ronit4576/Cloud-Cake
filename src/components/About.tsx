import React from 'react';
import { Heart, Award, Clock, Sparkles, Star } from 'lucide-react';
import ScrollAnimatedSection from './ScrollAnimatedSection';
import { useStaggeredAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const { elementRef: cardsRef, visibleItems } = useStaggeredAnimation(3, 200);

  return (
    <section className="py-20 bg-gradient-to-br from-white via-pink-50/30 to-purple-50/40 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-br from-purple-200/15 to-indigo-200/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-xl animate-bounce delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center px-2 sm:px-4">
          {/* Enhanced Header with Gradient Text */}
          <ScrollAnimatedSection animationType="slideUp" className="relative mb-12">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 relative">
              <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                About{' '}
              </span>
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent relative">
                Cloud Cake
                <Sparkles className="absolute -top-1 sm:-top-2 -right-4 sm:-right-6 lg:-right-8 w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-pink-400 animate-spin" />
                <Star className="absolute -bottom-1 -left-3 sm:-left-4 lg:-left-6 w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-purple-400 animate-pulse" />
              </span>
            </h2>

            {/* Decorative line */}
            <div className="flex items-center justify-center space-x-4 mb-6 sm:mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-16 sm:w-20"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent w-16 sm:w-20"></div>
            </div>
          </ScrollAnimatedSection>

          {/* Enhanced Description with Glass Effect */}
          <ScrollAnimatedSection animationType="fadeIn" delay={300} className="relative mb-12 sm:mb-16">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/20 relative overflow-hidden max-w-4xl mx-auto">
              {/* Glass effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed text-gray-700 relative z-10 font-medium">
                Cloud Cake is a home-based cakes Making in Amreli, lovingly run by
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                  {' '}
                  Mrs. Meghadodia
                </span>
                . We specialize in fresh, made-to-order cakes, cupcakes, and
                donuts — all fully customizable for
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent font-semibold">
                  {' '}
                  birthdays, weddings, and special occasions
                </span>
                .
              </p>
            </div>
          </ScrollAnimatedSection>

          {/* Enhanced Feature Cards */}
          <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-12 sm:mt-16 max-w-5xl mx-auto">
            {/* Made with Love Card */}
            <div className={`group relative transition-all duration-700 ease-out ${
              visibleItems.has(0) 
                ? 'opacity-100 transform translate-y-0 scale-100' 
                : 'opacity-0 transform translate-y-8 scale-95'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl sm:rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 overflow-hidden ${
                visibleItems.has(0) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Card background effects */}
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-pink-100/50 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-rose-100/50 to-transparent rounded-full"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6 group-hover:from-pink-200 group-hover:to-rose-200 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    <Heart className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-pink-500 group-hover:text-pink-600 group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-pink-600 transition-colors duration-300">
                    Made with Love
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                    Every cake is crafted with care and attention to detail,
                    ensuring each bite is perfect
                  </p>
                </div>
              </div>
            </div>

            {/* Quality Ingredients Card */}
            <div className={`group relative transition-all duration-700 ease-out ${
              visibleItems.has(1) 
                ? 'opacity-100 transform translate-y-0 scale-100' 
                : 'opacity-0 transform translate-y-8 scale-95'
            }`} style={{ transitionDelay: '200ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl sm:rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 overflow-hidden ${
                visibleItems.has(1) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Card background effects */}
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-purple-100/50 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-indigo-100/50 to-transparent rounded-full"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6 group-hover:from-purple-200 group-hover:to-indigo-200 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-purple-500 group-hover:text-purple-600 group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    Quality Ingredients
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                    Using only the finest ingredients for exceptional taste and
                    premium quality
                  </p>
                </div>
              </div>
            </div>

            {/* Fresh Daily Card */}
            <div className={`group relative transition-all duration-700 ease-out ${
              visibleItems.has(2) 
                ? 'opacity-100 transform translate-y-0 scale-100' 
                : 'opacity-0 transform translate-y-8 scale-95'
            }`} style={{ transitionDelay: '400ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl sm:rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 overflow-hidden sm:col-span-2 lg:col-span-1 ${
                visibleItems.has(2) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Card background effects */}
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-orange-100/50 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-amber-100/50 to-transparent rounded-full"></div>

                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6 group-hover:from-orange-200 group-hover:to-amber-200 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    <Clock className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-orange-500 group-hover:text-orange-600 group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    Fresh Daily
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
                    Baked fresh to order, never sitting on shelves — guaranteed
                    freshness every time
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action with Gradient */}
          <ScrollAnimatedSection animationType="glow" delay={600} className="mt-12 sm:mt-16">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl sm:rounded-3xl blur-lg opacity-20"></div>
              <div className="relative bg-gradient-to-r from-pink-500/10 to-purple-600/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/30 max-w-4xl mx-auto">
                <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-4 sm:mb-6 font-medium">
                  Ready to taste the difference? Let us create something special
                  for your next celebration!
                </p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4">
                  <div className="flex items-center space-x-1 sm:space-x-2 text-pink-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                    <span>Handcrafted with Love</span>
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2 text-purple-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Award className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                    <span>Premium Quality</span>
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2 text-orange-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                    <span>Always Fresh</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
