import React from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Sparkles,
  Star,
  Heart,
  Clock,
} from 'lucide-react';
import ScrollAnimatedSection from './ScrollAnimatedSection';
import { useStaggeredAnimation } from '../hooks/useScrollAnimation';

const Contact = () => {
  const { elementRef: contactCardsRef, visibleItems } = useStaggeredAnimation(2, 200);
  const { elementRef: actionCardsRef, visibleItems: actionVisibleItems } = useStaggeredAnimation(2, 150);

  const openWhatsApp = () => {
    window.open(
      'https://wa.me/919714026266?text=Hi%2C%20I%20want%20to%20order%20a%20cake!',
      '_blank'
    );
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/megha_j_dodia', '_blank');
  };

  const openGoogleMaps = () => {
    window.open('https://maps.app.goo.gl/a34u77yTMZGgVy549', '_blank');
  };

  const makePhoneCall = () => {
    window.location.href = 'tel:+919714026266';
  };

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-rose-50/50 to-purple-50/40 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-br from-pink-200/15 to-purple-200/15 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/3 right-10 w-32 h-32 bg-gradient-to-br from-rose-200/20 to-orange-200/20 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-gradient-to-br from-purple-200/10 to-indigo-200/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-xl animate-bounce delay-700"></div>

        {/* Floating decorative elements */}
        <Sparkles className="absolute top-40 left-1/3 w-6 h-6 text-pink-300/60 animate-spin" />
        <Star className="absolute top-60 right-1/3 w-5 h-5 text-purple-300/60 animate-pulse" />
        <Heart className="absolute bottom-40 left-1/2 w-4 h-4 text-rose-300/60 animate-bounce" />
        <Phone className="absolute top-1/2 left-1/5 w-5 h-5 text-green-300/50 animate-pulse delay-500" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Enhanced Header */}
        <ScrollAnimatedSection animationType="slideUp" className="text-center mb-12 sm:mb-16 px-2 sm:px-4 max-w-6xl mx-auto">
          <div className="relative">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                Get in{' '}
              </span>
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent relative">
                Touch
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
          </div>

          <div className="relative">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/20 max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>

              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-700 relative z-10 font-medium">
                Ready to order your perfect cake? We're here to make your
                celebrations
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                  {' '}
                  sweeter
                </span>
                !
              </p>

              <Heart className="absolute bottom-2 right-2 w-4 h-4 text-pink-400/60 animate-pulse" />
            </div>
          </div>
        </ScrollAnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-7xl mx-auto px-2 sm:px-4 lg:px-0">
          {/* Enhanced Contact Info */}
          <div ref={contactCardsRef} className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Location Card */}
            <div className={`group relative transition-all duration-700 ease-out ${
              visibleItems.has(0) 
                ? 'opacity-100 transform translate-x-0 scale-100' 
                : 'opacity-0 transform -translate-x-8 scale-95'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-2xl sm:rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"></div>

              <div
                className={`relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-white/30 group-hover:border-pink-200/50 overflow-hidden transform hover:-translate-y-2 ${
                  visibleItems.has(0) ? 'animate-glow-pulse' : ''
                }`}
                onClick={openGoogleMaps}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-pink-50/30 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-tr from-purple-50/30 to-transparent rounded-full"></div>

                <div className="flex items-start space-x-4 sm:space-x-6 relative z-10">
                  {/* Enhanced Icon */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 group-hover:from-pink-200 group-hover:to-rose-200 transition-all duration-300 shadow-lg group-hover:shadow-xl border border-pink-200/50">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-pink-500 group-hover:text-pink-600 group-hover:scale-110 transition-all duration-300" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-pink-600 transition-colors duration-300 flex flex-col sm:flex-row sm:items-center">
                      Pickup Location
                      <span className="text-xs text-pink-500 sm:ml-3 mt-1 sm:mt-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 bg-pink-100 px-2 py-1 rounded-full inline-block">
                        Click for directions
                      </span>
                    </h3>
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 text-xs sm:text-sm lg:text-base xl:text-lg font-medium">
                      Vrundavan Park-2, Satyam Banglow,
                      <br />
                      Opp. S.T. Division, Mahidairy Street,
                      <br />
                      Lathi Road, Amreli
                    </p>

                    {/* Location badge */}
                    <div className="mt-2 sm:mt-3 lg:mt-4 inline-flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <MapPin className="w-3 h-3 text-pink-500" />
                      <span className="text-xs font-semibold text-pink-600">
                        Get Directions
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-transparent bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>

            {/* Phone Card */}
            <div className={`group relative transition-all duration-700 ease-out ${
              visibleItems.has(1) 
                ? 'opacity-100 transform translate-x-0 scale-100' 
                : 'opacity-0 transform -translate-x-8 scale-95'
            }`} style={{ transitionDelay: '200ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 rounded-2xl sm:rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"></div>

              <div
                className={`relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-white/30 group-hover:border-green-200/50 overflow-hidden transform hover:-translate-y-2 ${
                  visibleItems.has(1) ? 'animate-glow-pulse' : ''
                }`}
                onClick={makePhoneCall}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-green-50/30 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-tr from-emerald-50/30 to-transparent rounded-full"></div>

                <div className="flex items-start space-x-4 sm:space-x-6 relative z-10">
                  {/* Enhanced Icon */}
                  <div className="relative">
                    <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 group-hover:from-green-200 group-hover:to-emerald-200 transition-all duration-300 shadow-lg group-hover:shadow-xl border border-green-200/50">
                      <Phone className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-green-500 group-hover:text-green-600 group-hover:scale-110 transition-all duration-300" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 group-hover:text-green-600 transition-colors duration-300 flex flex-col sm:flex-row sm:items-center">
                      Call Us
                      <span className="text-xs text-green-500 sm:ml-3 mt-1 sm:mt-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 bg-green-100 px-2 py-1 rounded-full inline-block">
                        Click to call
                      </span>
                    </h3>
                    <p className="text-gray-600 text-base sm:text-lg lg:text-xl xl:text-2xl group-hover:text-gray-700 transition-colors duration-300 font-bold">
                      +91 97140 26266
                    </p>

                    {/* Call badge */}
                    <div className="mt-2 sm:mt-3 lg:mt-4 inline-flex items-center space-x-1 sm:space-x-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <Phone className="w-3 h-3 text-green-500" />
                      <span className="text-xs font-semibold text-green-600">
                        Make a Call
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-transparent bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Enhanced Action Buttons */}
          <div ref={actionCardsRef} className="space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Order Section */}
            <div className={`relative group transition-all duration-700 ease-out ${
              actionVisibleItems.has(0) 
                ? 'opacity-100 transform translate-x-0 scale-100' 
                : 'opacity-0 transform translate-x-8 scale-95'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-2xl sm:rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"></div>

              <div className={`relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 text-center overflow-hidden ${
                actionVisibleItems.has(0) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-bl from-pink-50/30 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-tr from-purple-50/30 to-transparent rounded-full"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4 lg:mb-6">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-yellow-500 animate-pulse" />
                    <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                      Ready to Order?
                    </h3>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-pink-500 animate-spin" />
                  </div>

                  <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                    {/* WhatsApp Button */}
                    <div className="relative group/btn">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-md opacity-30 group-hover/btn:opacity-50 transition-opacity duration-300 scale-110"></div>
                      <button
                        onClick={openWhatsApp}
                        className="relative w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 overflow-hidden"
                      >
                        {/* Button glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 group-hover/btn:opacity-30 transition-opacity duration-300 blur-sm"></div>

                        <div className="relative z-10 bg-white/20 rounded-full p-2">
                          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="relative z-10">
                          Order via WhatsApp
                        </span>

                        {/* Floating sparkles */}
                        <Sparkles className="absolute top-1 right-1 w-2 h-2 text-green-200 animate-pulse opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                      </button>
                    </div>

                    {/* Instagram Button */}
                    <div className="relative group/btn">
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-md opacity-30 group-hover/btn:opacity-50 transition-opacity duration-300 scale-110"></div>
                      <button
                        onClick={openInstagram}
                        className="relative w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2 overflow-hidden"
                      >
                        {/* Button glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-0 group-hover/btn:opacity-30 transition-opacity duration-300 blur-sm"></div>

                        <div className="relative z-10 bg-white/20 rounded-full p-2">
                          <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="relative z-10">
                          Follow @megha_j_dodia
                        </span>

                        {/* Floating sparkles */}
                        <Heart className="absolute top-1 right-1 w-2 h-2 text-pink-200 animate-pulse opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Business Hours */}
            <div className={`relative group transition-all duration-700 ease-out ${
              actionVisibleItems.has(1) 
                ? 'opacity-100 transform translate-x-0 scale-100' 
                : 'opacity-0 transform translate-x-8 scale-95'
            }`} style={{ transitionDelay: '150ms' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-600/10 rounded-2xl sm:rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"></div>

              <div className={`relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl border border-white/30 overflow-hidden ${
                actionVisibleItems.has(1) ? 'animate-glow-pulse' : ''
              }`}>
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-orange-50/30 to-transparent rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-amber-50/30 to-transparent rounded-full"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4 lg:mb-6">
                    <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl sm:rounded-2xl p-2 shadow-md border border-orange-200/50">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-orange-500" />
                    </div>
                    <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-300">
                      Business Hours
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-gradient-to-r from-orange-50/50 to-amber-50/50 rounded-xl sm:rounded-2xl p-3 border border-orange-100/50 text-center sm:text-left mb-2">
                      <span className="font-semibold text-gray-700 text-xs sm:text-sm lg:text-base">
                        Monday - Sunday
                      </span>
                      <span className="font-bold text-orange-600 text-xs sm:text-sm lg:text-base mt-1 sm:mt-0">
                        9:00 AM - 8:00 PM
                      </span>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-xs text-gray-500 font-medium">
                        Open 7 days a week for your sweet cravings! 🎂
                      </p>
                    </div>

                    {/* Status indicator */}
                    <div className="flex items-center justify-center space-x-2 mt-2 sm:mt-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs font-semibold text-green-600">
                        Open Daily
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-transparent bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <ScrollAnimatedSection animationType="glow" delay={400} className="text-center mt-8 sm:mt-12 lg:mt-16 px-2 sm:px-4 max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-600/10 rounded-2xl sm:rounded-3xl blur-lg"></div>
            <div className="relative bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg border border-white/30">
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-4">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-yellow-500 animate-pulse" />
                  <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Let's Create Something Sweet Together!
                  </h3>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-pink-500 animate-spin" />
                </div>

                <p className="text-gray-700 mb-3 sm:mb-4 lg:mb-6 font-medium text-sm sm:text-base lg:text-lg">
                  Every sweet creation tells a story. Let us help you tell yours.
                </p>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-6">
                  <div className="flex items-center space-x-1 sm:space-x-2 text-pink-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 animate-pulse" />
                    <span>Made with Love</span>
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2 text-purple-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 animate-pulse delay-300" />
                    <span>Premium Quality</span>
                  </div>
                  <div className="flex items-center space-x-1 sm:space-x-2 text-rose-600 font-semibold text-xs sm:text-sm lg:text-base">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 animate-spin" />
                    <span>Custom Designs</span>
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

export default Contact;
