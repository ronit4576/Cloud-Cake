import React from 'react';
import { ArrowDown, Sparkles, Star, Heart, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import cakeAnimation from '/public/animations/iFIdx08pj3.json';

const Hero = () => {
  const navigate = useNavigate();

  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    
    if (productsSection) {
      // Enhanced mobile-friendly scrolling
      const isMobile = window.innerWidth <= 768;
      const offset = isMobile ? 60 : 80; // Account for mobile header height
      
      const elementPosition = productsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Add haptic feedback for mobile devices
      if ('vibrate' in navigator && isMobile) {
        navigator.vibrate(50);
      }
    }
  };

  const openChatbot = () => {
    const event = new CustomEvent('openChatbot', {
      detail: { productType: 'cake' },
    });
    window.dispatchEvent(event);
  };

  const goToGallery = () => {
    navigate('/gallery');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Multiple Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/50 via-pink-50/30 to-purple-50/50"></div>

        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200/15 via-transparent to-purple-200/15 animate-pulse"></div>

        {/* Moving gradient waves */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pink-300/10 via-rose-300/5 to-purple-300/10 animate-pulse delay-1000"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-purple-300/8 via-pink-300/4 to-rose-300/8 animate-pulse delay-2000"></div>
        </div>

        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f8b4cb' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        ></div>
      </div>

      {/* Enhanced Floating Elements with Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Additional magical floating elements */}
        <div className="absolute top-10 right-1/3 w-4 h-4 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-20 left-1/5 w-3 h-3 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full animate-ping delay-1500"></div>
        <div className="absolute top-2/3 right-1/5 w-2 h-2 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full animate-ping delay-2000"></div>

        {/* Large floating elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-200/15 to-rose-300/15 rounded-full blur-md animate-pulse">
          <div className="absolute inset-4 bg-gradient-to-br from-pink-300/50 to-rose-400/50 rounded-full flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-pink-500 animate-spin" />
          </div>
        </div>

        <div className="absolute bottom-32 right-16 w-24 h-24 bg-gradient-to-br from-rose-200/20 to-purple-300/20 rounded-full blur-sm animate-bounce">
          <div className="absolute inset-3 bg-gradient-to-br from-rose-300/60 to-purple-400/60 rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-rose-500 animate-pulse" />
          </div>
        </div>

        <div className="absolute top-1/3 right-20 w-20 h-20 bg-gradient-to-br from-orange-200/20 to-pink-300/20 rounded-full blur-sm animate-pulse delay-500">
          <div className="absolute inset-2 bg-gradient-to-br from-orange-300/50 to-pink-400/50 rounded-full flex items-center justify-center">
            <Star className="w-5 h-5 text-orange-500 animate-spin delay-300" />
          </div>
        </div>

        {/* Medium floating elements */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-gradient-to-br from-pink-300/15 to-purple-300/15 rounded-full animate-bounce delay-700">
          <div className="absolute inset-2 bg-gradient-to-br from-pink-400/40 to-purple-400/40 rounded-full flex items-center justify-center">
            <Crown className="w-4 h-4 text-pink-600 animate-pulse delay-500" />
          </div>
        </div>

        <div className="absolute bottom-1/4 left-1/3 w-12 h-12 bg-gradient-to-br from-rose-300/15 to-pink-400/15 rounded-full animate-pulse delay-1000">
          <div className="absolute inset-1 bg-gradient-to-br from-rose-400/50 to-pink-500/50 rounded-full"></div>
        </div>

        {/* Small floating sparkles */}
        <div className="absolute top-40 left-1/2 w-8 h-8 bg-gradient-to-br from-yellow-200/20 to-orange-300/20 rounded-full animate-bounce delay-300">
          <Sparkles className="w-3 h-3 text-yellow-500 m-2.5 animate-spin" />
        </div>

        <div className="absolute bottom-40 right-1/4 w-6 h-6 bg-gradient-to-br from-purple-200/20 to-indigo-300/20 rounded-full animate-pulse delay-800">
          <Star className="w-2 h-2 text-purple-500 m-2 animate-pulse" />
        </div>

        {/* Floating decorative icons */}
        <Sparkles className="absolute top-32 left-1/3 w-6 h-6 text-pink-400/60 animate-spin" />
        <Star className="absolute top-52 right-1/4 w-5 h-5 text-purple-400/60 animate-pulse delay-400" />
        <Heart className="absolute bottom-32 left-1/2 w-4 h-4 text-rose-400/60 animate-bounce delay-600" />
        <Crown className="absolute top-60 left-1/5 w-5 h-5 text-yellow-400/50 animate-pulse delay-900" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Enhanced Animation Container */}
          <div className="flex justify-center lg:justify-start relative order-1 lg:order-1">
            {/* Glow effect behind animation */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-300/15 to-purple-400/15 rounded-full blur-xl scale-110 animate-pulse"></div>

            {/* Additional glow rings */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-300/8 to-pink-400/8 rounded-full blur-2xl scale-125 animate-pulse delay-500"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-300/6 to-indigo-400/6 rounded-full blur-3xl scale-150 animate-pulse delay-1000"></div>

            {/* Animation with enhanced styling */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-pink-100/20 rounded-full blur-lg"></div>
              <Lottie
                animationData={cakeAnimation}
                loop={true}
                className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
              />

              {/* Floating elements around animation */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full animate-bounce delay-200 shadow-lg">
                <Star className="w-4 h-4 text-white m-2" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full animate-pulse delay-500 shadow-lg">
                <Heart className="w-3 h-3 text-white m-1.5" />
              </div>

              {/* Additional floating magic */}
              <div className="absolute top-1/4 -left-6 w-5 h-5 bg-gradient-to-br from-purple-300 to-indigo-400 rounded-full animate-bounce delay-700 shadow-md">
                <Sparkles className="w-2 h-2 text-white m-1.5" />
              </div>
              <div className="absolute bottom-1/3 -right-6 w-4 h-4 bg-gradient-to-br from-rose-300 to-pink-400 rounded-full animate-pulse delay-1000 shadow-md">
                <Crown className="w-2 h-2 text-white m-1" />
              </div>
            </div>
          </div>

          {/* Enhanced Content */}
          <div className="text-center lg:text-left space-y-6 sm:space-y-8 relative order-2 lg:order-2 px-2 sm:px-4 lg:px-0">
            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-pink-200/5 to-purple-200/5 rounded-full blur-lg"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-rose-200/5 to-pink-200/5 rounded-full blur-md"></div>

            <div className="space-y-4 sm:space-y-6 relative z-10">
              {/* Enhanced Badge */}
              <div className="inline-flex items-center relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-600/15 rounded-full blur-sm animate-pulse"></div>
                <div className="relative bg-white/90 backdrop-blur-md rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-2xl border border-white/40 overflow-hidden group hover:scale-105 transition-all duration-300">
                  {/* Badge background effects */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-50/40 to-purple-50/40 group-hover:from-pink-50/60 group-hover:to-purple-50/60 transition-all duration-300"></div>
                  <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>

                  <div className="relative z-10 flex items-center">
                    <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-full p-1 mr-2 sm:mr-3 shadow-md group-hover:shadow-lg transition-shadow duration-300">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-pink-500 animate-spin group-hover:text-pink-600" />
                    </div>
                    <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-bold text-sm sm:text-base group-hover:from-pink-700 group-hover:to-purple-700">
                      Fresh • Homemade • Delicious
                    </span>
                  </div>
                </div>
              </div>

              {/* Enhanced Title */}
              <div className="relative">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight relative group">
                  <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg relative">
                    Cloud
                    <Sparkles className="absolute -top-1 sm:-top-2 -right-4 sm:-right-6 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-pink-400 animate-spin group-hover:scale-125 transition-transform duration-300" />
                  </span>
                  <span className="bg-gradient-to-r from-rose-500 via-purple-500 to-rose-600 bg-clip-text text-transparent drop-shadow-lg relative">
                    {' '}
                    Cake
                    <Star className="absolute -top-1 -right-3 sm:-right-4 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-purple-400 animate-pulse group-hover:scale-125 transition-transform duration-300" />
                  </span>

                  {/* Text glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-rose-500/0 to-purple-600/0 group-hover:from-pink-500/10 group-hover:via-rose-500/10 group-hover:to-purple-600/10 blur-xl transition-all duration-500 -z-10"></div>
                </h1>

                {/* Title glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-purple-600/5 blur-lg -z-10"></div>
              </div>

              {/* Enhanced Subtitle */}
              <div className="relative">
                <p className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 bg-clip-text text-transparent">
                  Homemade. Customized. Delicious.
                </p>
                <div className="flex items-center justify-center lg:justify-start space-x-2 mt-2">
                  <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-10 sm:w-12"></div>
                  <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse"></div>
                  <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent w-10 sm:w-12"></div>
                </div>
              </div>

              {/* Enhanced Description */}
              <div className="relative">
                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-xl border border-white/30 max-w-md mx-auto lg:mx-0 relative overflow-hidden group hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                  <div className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full group-hover:from-pink-100/50 transition-all duration-300"></div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>

                  <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed relative z-10 font-medium">
                    Fresh, made-to-order cakes by
                    <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold group-hover:from-pink-700 group-hover:to-purple-700">
                      {' '}
                      Mrs. Meghadodia
                    </span>{' '}
                    in Amreli. Every cake tells a story of
                    <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent font-semibold group-hover:from-rose-600 group-hover:to-pink-600">
                      {' '}
                      love and celebrations
                    </span>
                    .
                  </p>

                  <Heart className="absolute bottom-2 right-2 w-4 h-4 text-pink-400/60 animate-pulse group-hover:text-pink-500/80 group-hover:scale-110 transition-all duration-300" />
                </div>
              </div>
            </div>

            {/* Enhanced Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start relative z-10">
              {/* Primary Button */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full blur-md opacity-25 group-hover:opacity-50 transition-all duration-300 scale-110 group-hover:scale-125"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500 scale-125"></div>
                <button
                  onClick={openChatbot}
                  className="relative bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:from-pink-600 hover:to-rose-600 transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 sm:space-x-3 overflow-hidden w-full sm:w-auto"
                >
                  {/* Button glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>

                  <span className="relative z-10">Order Now</span>
                  <div className="relative z-10 bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors duration-300">
                    <span className="text-lg">🎂</span>
                  </div>

                  {/* Floating sparkles */}
                  <Sparkles className="absolute top-1 right-1 w-3 h-3 text-pink-200 animate-spin opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Star className="absolute bottom-1 left-1 w-2 h-2 text-rose-200 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200" />
                </button>
              </div>

              {/* Secondary Button */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-300/20 to-purple-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 scale-110 group-hover:scale-125"></div>
                <button
                  onClick={goToGallery}
                  className="relative border-2 border-pink-300 text-pink-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 hover:border-pink-400 transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 backdrop-blur-md bg-white/80 shadow-lg hover:shadow-2xl overflow-hidden w-full sm:w-auto"
                >
                  {/* Button background effects */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>

                  <span className="relative z-10 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent group-hover:from-pink-700 group-hover:to-purple-700">
                    View Gallery
                  </span>

                  {/* Floating star */}
                  <Star className="absolute top-1 right-1 w-3 h-3 text-purple-400 animate-spin opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Heart className="absolute bottom-1 left-1 w-2 h-2 text-pink-400 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Arrow */}
      <div
        className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce group touch-manipulation"
      >
        <button
          onClick={scrollToProducts}
          onTouchStart={(e) => {
            e.currentTarget.style.transform = 'scale(0.95)';
          }}
          onTouchEnd={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            // Small delay to ensure the touch interaction is visible
            setTimeout(() => scrollToProducts(), 100);
          }}
          className="relative cursor-pointer hover:animate-pulse active:animate-pulse focus:outline-none focus:ring-4 focus:ring-pink-300/50 rounded-full"
          aria-label="Scroll to products section"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-500/20 rounded-full blur-md scale-150 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-300/10 to-purple-400/10 rounded-full blur-lg scale-200 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-500"></div>

          {/* Main button */}
          <div className="relative bg-white/90 backdrop-blur-md rounded-full p-3 sm:p-4 shadow-xl border border-white/40 group-hover:bg-white group-hover:shadow-2xl group-hover:scale-110 group-active:scale-95 transition-all duration-300 overflow-hidden min-h-[56px] min-w-[56px] sm:min-h-[64px] sm:min-w-[64px] flex items-center justify-center">
            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] group-active:translate-x-[200%] transition-transform duration-700"></div>

            <ArrowDown className="text-pink-500 w-5 h-5 sm:w-6 sm:h-6 relative z-10 group-hover:text-pink-600 group-hover:scale-125 group-active:scale-110 transition-all duration-300" />

            {/* Floating sparkle */}
            <Sparkles className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 text-pink-400 animate-spin opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />
            <Star className="absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1 w-2 h-2 text-purple-400 animate-pulse opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500 delay-200" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default Hero;