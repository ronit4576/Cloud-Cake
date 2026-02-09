import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause, ArrowLeft, Sparkles, Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface MediaItem {
  id: number;
  src: string;
  alt: string;
  type: 'image' | 'video';
  category: string;
}

const Gallery: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isPlaying, setIsPlaying] = useState(false);

  const mediaItems: MediaItem[] = [
    // Birthday Cakes (5 images)
    { id: 1, src: '/gallery/Bcake1.jpg', alt: 'Barbie birthday cake with rainbow topper and star decorations.', type: 'image', category: 'birthday' },
    { id: 2, src: '/gallery/Bcake3.jpg', alt: 'Unique cake designed like a sewing machine and button set – tailor special.', type: 'image', category: 'birthday' },
    { id: 3, src: '/gallery/birthday.jpg', alt: 'Princess doll cake in blue gown – perfect for a little girl’s birthday.', type: 'image', category: 'birthday' },
    { id: 4, src: '/gallery/birthday1.jpg', alt: 'Cute pink-themed birthday cake with balloons and sprinkles.', type: 'image', category: 'birthday'}, 
    { id: 5, src: '/gallery/birthday2.jpg', alt: 'Mickey Mouse double-layer cake for fun-themed birthdays.', type: 'image', category: 'birthday' },
    { id: 6, src: '/gallery/birthday3.jpg', alt: 'Peachy doll cake with elegant lace detail and topper.', type: 'image', category: 'birthday'
    },
    
    // Anniversary Cakes (2 images)
    { id: 7, src: '/gallery/AnniversaryCake1.jpg', alt: 'Anniversary cake with stock market theme and money toppers.', type: 'image', category: 'anniversary' },
    { id: 8, src: '/gallery/anniversary.jpg', alt: 'Fresh fruit-loaded anniversary cake with elegant cream work.', type: 'image', category: 'anniversary' },
    { id: 9, src: '/gallery/anniversary1.jpg', alt: 'Two-tier floral anniversary cake with golden highlights.', type: 'image', category: 'anniversary' },
    
    // Occasion Cakes (3 images)
    { id: 10, src: '/gallery/weddingcake.jpg', alt: 'Elegant Wedding Cake', type: 'image', category: 'occasion' },
    { id: 11, src: '/gallery/occa.jpg', alt: 'Graduation theme cake for farewell or batch celebrations.', type: 'image', category: 'occasion' },
    { id: 12, src: '/gallery/occa1.mp4', alt: 'Christmas-themed cake with Santa and festive decor.', type: 'video', category: 'occasion' },
    { id: 13, src: '/gallery/occa2.jpg', alt: 'Best Dad cake with superhero and cartoon toppers – Father`s Day special.', type: 'image', category: 'occasion' },
  
    { id: 14, src: '/gallery/occa1.jpg', alt: 'Sky blue kite cake – perfect for Uttarayan or festive occasions.', type: 'image', category: 'occasion' },
  
    { id: 15, src: '/gallery/Bcake2.jpg', alt: 'Minimal pink floral cake with “MOM” – perfect for Mother’s Day', type: 'image', category: 'occasion' },
    
    // Cheesecakes (1 image)
    { id: 16, src: '/gallery/cheesecake.jpg', alt: 'Rich chocolate and blueberry cheesecake for dessert lovers.', type: 'image', category: 'cheesecakes' },
    
    // Other existing items
    { id: 17, src: '/gallery/cupcake.jpg', alt: 'Colorful Cupcakes', type: 'image', category: 'cupcakes' },
    { id: 18, src: '/gallery/Donuts.jpg', alt: 'Fresh Donuts', type: 'image', category: 'donuts' },
    { id: 19, src: '/gallery/kunafa.jpg', alt: 'Delicious Kunafa with crispy pastry and sweet filling', type: 'image', category: 'kunafa' },
    { id: 20, src: '/gallery/kunafa-biscoff.jpg', alt: 'Perfect combination of Kunafa and Biscoff flavors', type: 'image', category: 'kunafa' },
    { id: 21, src: '/gallery/biscoff.jpg', alt: 'Rich and creamy Biscoff dessert', type: 'image', category: 'kunafa' },
    
    // Additional Categories
    { id: 23, src: '/gallery/cartoon.jpg', alt: 'Fun cartoon-themed cake with colorful characters', type: 'image', category: 'birthday' },
    { id: 24, src: '/gallery/diet cake.jpg', alt: 'Healthy diet-friendly cake option', type: 'image', category: 'dietcake' },
    { id: 25, src: '/gallery/heart.jpg', alt: 'Beautiful heart-shaped cake perfect for romantic occasions', type: 'image', category: 'birthday' },
    { id: 26, src: '/gallery/janmastmi.jpg', alt: 'Janmashtami themed cake with Krishna decorations', type: 'image', category: 'occasion' },
    { id: 27, src: '/gallery/janmastmi2.jpg', alt: 'Janmashtami celebration cake with festive design', type: 'image', category: 'occasion' },
    { id: 28, src: '/gallery/jungle.jpg', alt: 'Jungle theme cake with wild animal decorations', type: 'image', category: 'birthday' },
    { id: 29, src: '/gallery/money-money.jpg', alt: 'Money-themed cake perfect for financial celebrations', type: 'image', category: 'birthday' },
    { id: 30, src: '/gallery/pinl.jpg', alt: 'Beautiful pink-themed elegant cake', type: 'image', category: 'birthday' },
    { id: 31, src: '/gallery/cake_process.mp4', alt: 'Cake Making Process', type: 'video', category: 'process' }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: '🎂', emoji: '🎂' },
    { id: 'birthday', name: 'Birthday', icon: '🎉', emoji: '🎉' },
    { id: 'anniversary', name: 'Anniversary', icon: '💕', emoji: '💕' },
    { id: 'occasion', name: 'Special Occasions', icon: '🎊', emoji: '🎊' },
    { id: 'cheesecakes', name: 'Cheesecakes', icon: '🍰', emoji: '🍰' },
    { id: 'cupcakes', name: 'Cupcakes', icon: '🧁', emoji: '🧁' },
    { id: 'donuts', name: 'Donuts', icon: '🍩', emoji: '🍩' },
    { id: 'kunafa', name: 'Kunafa/Biscoff', icon: '🍯', emoji: '🍯' },
    { id: 'dietcake', name: 'Diet Cake', icon: '🥗', emoji: '🥗' },
    { id: 'process', name: 'Process', icon: '🎬', emoji: '🎬' }
  ];

  const filteredMedia = selectedCategory === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category === selectedCategory);

  const openModal = (media: MediaItem) => {
    setSelectedMedia(media);
    setIsPlaying(false);
  };

  const closeModal = () => {
    setSelectedMedia(null);
    setIsPlaying(false);
  };

  const navigateMedia = (direction: 'prev' | 'next') => {
    if (!selectedMedia) return;
    
    const currentIndex = filteredMedia.findIndex(item => item.id === selectedMedia.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredMedia.length - 1;
    } else {
      newIndex = currentIndex < filteredMedia.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedMedia(filteredMedia[newIndex]);
    setIsPlaying(false);
  };

  const toggleVideoPlay = () => {
    const video = document.querySelector('#modal-video') as HTMLVideoElement;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const goBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-200/20 to-purple-200/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-br from-purple-200/15 to-indigo-200/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-xl animate-bounce delay-500"></div>

        {/* Floating decorative elements */}
        <Sparkles className="absolute top-40 left-1/3 w-6 h-6 text-pink-300/60 animate-spin" />
        <Star className="absolute top-60 right-1/3 w-5 h-5 text-purple-300/60 animate-pulse" />
        <Heart className="absolute bottom-40 left-1/2 w-4 h-4 text-rose-300/60 animate-bounce" />
      </div>

      <div className="relative z-10">
        {/* Header with Back Button */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-pink-100/50 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={goBack}
                className="flex items-center space-x-2 text-pink-600 hover:text-pink-700 transition-colors duration-200 group"
              >
                <div className="bg-pink-100 rounded-full p-2 group-hover:bg-pink-200 transition-colors duration-200">
                  <ArrowLeft className="w-5 h-5" />
                </div>
                <span className="font-semibold hidden sm:inline">Back to Home</span>
              </button>
              
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Sweet Gallery
                </h1>
                <p className="text-sm text-gray-600 hidden sm:block">Our delicious creations</p>
              </div>
              
              <div className="w-20"></div> {/* Spacer for centering */}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Enhanced Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 relative">
                <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                  Our{' '}
                </span>
                <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent relative">
                  Sweet Gallery
                  <Sparkles className="absolute -top-2 -right-6 sm:-right-8 w-5 h-5 sm:w-6 sm:h-6 text-pink-400 animate-spin" />
                  <Star className="absolute -bottom-1 -left-4 sm:-left-6 w-3 h-3 sm:w-4 sm:h-4 text-purple-400 animate-pulse" />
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
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/20 max-w-2xl sm:max-w-3xl mx-auto relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-bl from-pink-100/30 to-transparent rounded-full"></div>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 relative z-10 font-medium">
                  Explore our delicious creations and see the artistry that goes into every
                  <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                    {' '}cake, cupcake, and sweet treat{' '}
                  </span>
                  we make with love.
                </p>
              </div>
            </div>
          </div>

          {/* Enhanced Category Filter - Mobile Optimized */}
          <div className="mb-8 sm:mb-12">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base touch-manipulation ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg border-2 border-transparent'
                      : 'bg-white/90 text-gray-700 border-2 border-gray-200/60 hover:border-pink-300 hover:text-pink-600 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 shadow-md hover:shadow-lg'
                  }`}
                >
                  <span className="text-base sm:text-lg">{category.emoji}</span>
                  <span className="font-semibold">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Gallery Grid - Mobile Optimized */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-0">
            {filteredMedia.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl active:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 active:scale-105 active:-translate-y-2 cursor-pointer bg-white/95 backdrop-blur-sm border border-white/40 touch-manipulation"
                onClick={() => openModal(item)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Enhanced aspect ratio container */}
                <div className="aspect-square relative overflow-hidden">
                  {item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-active:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <video
                        src={item.src}
                        className="w-full h-full object-cover"
                        muted
                        preload="metadata"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 sm:p-4 border border-white/30">
                          <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Enhanced Overlay */}
                  {/* Enhanced Overlay - Always visible on mobile, hover on desktop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:opacity-0 sm:group-hover:opacity-100 sm:group-active:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-2 sm:bottom-3 lg:bottom-4 left-2 sm:left-3 lg:left-4 right-2 sm:right-3 lg:right-4">
                      <h3 className="text-white font-bold text-xs sm:text-sm lg:text-base xl:text-lg mb-1 sm:mb-2 line-clamp-2 leading-tight">
                        {item.alt}
                      </h3>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block bg-white/25 backdrop-blur-sm rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-white text-xs font-semibold border border-white/30 truncate">
                          {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                        </span>
                        <div className="bg-white/25 backdrop-blur-sm rounded-full p-1 sm:p-1.5 border border-white/30 flex-shrink-0">
                          <span className="text-xs">
                            {item.type === 'video' ? '🎬' : '📸'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Category badge - Hidden on mobile to save space, visible on hover for desktop */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 hidden sm:block opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 group-active:translate-y-0">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md border border-white/20">
                      {categories.find(cat => cat.id === item.category)?.emoji} {item.type === 'video' ? 'VIDEO' : 'PHOTO'}
                    </div>
                  </div>
                </div>

                {/* Card border glow */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl border border-transparent bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-rose-500/20 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Enhanced Empty State */}
          {filteredMedia.length === 0 && (
            <div className="text-center py-12 sm:py-16">
              <div className="relative">
                <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-lg border border-white/20 max-w-md mx-auto">
                  <div className="text-6xl sm:text-8xl mb-4">🎂</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">No Items Found</h3>
                  <p className="text-gray-600 text-base sm:text-lg">No delicious treats found in this category. Please try selecting a different category!</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Modal - Mobile Optimized */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="relative max-w-4xl max-h-full w-full">
            {/* Enhanced Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-2 sm:top-4 right-2 sm:right-4 z-50 bg-white/90 hover:bg-white rounded-full p-2 sm:p-3 text-gray-900 hover:text-gray-950 transition-all shadow-lg border-2 border-white/50 touch-manipulation"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-2" />
            </button>

            {/* Enhanced Navigation Buttons */}
            {filteredMedia.length > 1 && (
              <>
                <button
                  onClick={() => navigateMedia('prev')}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-40 bg-white/90 hover:bg-white rounded-full p-2 sm:p-3 text-gray-900 hover:text-gray-950 transition-all shadow-lg border-2 border-white/50 touch-manipulation"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-2" />
                </button>

                <button
                  onClick={() => navigateMedia('next')}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-40 bg-white/90 hover:bg-white rounded-full p-2 sm:p-3 text-gray-900 hover:text-gray-950 transition-all shadow-lg border-2 border-white/50 touch-manipulation"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-2" />
                </button>
              </>
            )}

            {/* Enhanced Media Content */}
            <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl mx-2 sm:mx-0">
              {selectedMedia.type === 'image' ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.alt}
                  className="w-full max-h-[60vh] sm:max-h-[70vh] object-contain bg-gray-50"
                />
              ) : (
                <div className="relative">
                  <video
                    id="modal-video"
                    src={selectedMedia.src}
                    className="w-full max-h-[60vh] sm:max-h-[70vh] object-contain bg-gray-50"
                    controls={false}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />
                  <button
                    onClick={toggleVideoPlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 active:bg-black/30 transition-colors touch-manipulation"
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 sm:p-6 border border-white/30">
                      {isPlaying ? (
                        <Pause className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                      ) : (
                        <Play className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                      )}
                    </div>
                  </button>
                </div>
              )}

              {/* Enhanced Media Info */}
              <div className="p-4 sm:p-6 bg-gradient-to-r from-pink-50 to-purple-50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                      {selectedMedia.alt}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-pink-200/50">
                        <span className="text-pink-600 font-semibold text-xs sm:text-sm">
                          {categories.find(cat => cat.id === selectedMedia.category)?.emoji} {selectedMedia.category.charAt(0).toUpperCase() + selectedMedia.category.slice(1)}
                        </span>
                      </div>
                      <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-purple-200/50">
                        <span className="text-purple-600 font-semibold text-xs sm:text-sm">
                          {selectedMedia.type === 'video' ? '🎬 Video' : '📸 Image'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;