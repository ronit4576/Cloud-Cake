import React from 'react';
import {
  Cake,
  Cake as Cupcake,
  Donut,
  FileText,
  Sparkles,
  Star,
  Heart,
} from 'lucide-react';
import ScrollAnimatedSection from './ScrollAnimatedSection';
import { useStaggeredAnimation } from '../hooks/useScrollAnimation';

const Products = () => {
  const { elementRef: productsRef, visibleItems } = useStaggeredAnimation(6, 150);

  const products = [
    {
      id: 1,
      name: 'Custom Cakes',
      description: 'Personalized cakes for any celebration',
      price: 'Starting from ₹350 (varies by design)',
      icon: Cake,
      image:
        'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-pink-400 to-rose-400',
      cardGradient: 'from-pink-500/20 to-rose-500/20',
      hoverGradient: 'from-pink-500/30 to-rose-500/30',
      productType: 'cake',
    },
    {
      id: 2,
      name: 'Cupcakes',
      description: 'Delightful individual treats',
      price: 'Starting from ₹40 each (flavour/design based)',
      icon: Cupcake,
      image:
        'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-rose-400 to-pink-400',
      cardGradient: 'from-rose-500/20 to-pink-500/20',
      hoverGradient: 'from-rose-500/30 to-pink-500/30',
      productType: 'cupcake',
    },
    {
      id: 3,
      name: 'Donuts',
      description: 'Fresh glazed and filled donuts',
      price: 'Starting from ₹40 each (based on filling/topping)',
      icon: Donut,
      image:
        'https://images.pexels.com/photos/1191639/pexels-photo-1191639.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-orange-400 to-pink-400',
      cardGradient: 'from-orange-500/20 to-pink-500/20',
      hoverGradient: 'from-orange-500/30 to-pink-500/30',
      productType: 'donut',
    },
    {
      id: 4,
      name: 'Festival Specials',
      description: 'Festival-themed cakes for Diwali, Christmas, Raksha Bandhan & more',
      price: 'Starting from ₹550 (theme & size may vary)',
      icon: FileText,
      image:
        'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-purple-400 to-pink-400',
      cardGradient: 'from-purple-500/20 to-pink-500/20',
      hoverGradient: 'from-purple-500/30 to-pink-500/30',
      productType: 'festival',
    },
    {
      id: 5,
      name: 'Customized Chocolates',
      description: 'Handmade chocolates with names, shapes or themed messages',
      icon: Heart,
      image:
        'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-amber-400 to-rose-400',
      cardGradient: 'from-amber-500/20 to-rose-500/20',
      hoverGradient: 'from-amber-500/30 to-rose-500/30',
      productType: 'chocolate',
    },
    {
      id: 6,
      name: 'Cheesecakes',
      description: 'Rich, creamy cheesecakes in various seasonal flavours',
      icon: Cake,
      image:
        'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-yellow-400 to-orange-400',
      cardGradient: 'from-yellow-500/20 to-orange-500/20',
      hoverGradient: 'from-yellow-500/30 to-orange-500/30',
      productType: 'cheesecake',
    },
  ];

  const openChatbot = (productType: string) => {
    const event = new CustomEvent('openChatbot', {
      detail: { productType },
    });
    window.dispatchEvent(event);
  };

  return (
    <section
      id="products"
      className="py-20 bg-gradient-to-br from-white via-pink-50/40 to-purple-50/30 relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-20 w-40 h-40 bg-gradient-to-br from-pink-200/15 to-purple-200/15 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/3 right-10 w-32 h-32 bg-gradient-to-br from-rose-200/20 to-orange-200/20 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-gradient-to-br from-purple-200/10 to-indigo-200/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-gradient-to-br from-pink-200/25 to-rose-200/25 rounded-full blur-xl animate-bounce delay-700"></div>

        <Sparkles className="absolute top-40 left-1/3 w-6 h-6 text-pink-300/60 animate-spin" />
        <Star className="absolute top-60 right-1/3 w-5 h-5 text-purple-300/60 animate-pulse" />
        <Heart className="absolute bottom-40 left-1/2 w-4 h-4 text-rose-300/60 animate-bounce" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <ScrollAnimatedSection animationType="slideUp" className="text-center mb-12 sm:mb-16 px-2 sm:px-4">
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                Our{' '}
              </span>
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent relative">
                Delicious
                <Sparkles className="absolute -top-1 sm:-top-2 -right-6 sm:-right-8 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-pink-400 animate-spin" />
              </span>
              <span className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                {' '}
                Products
              </span>
            </h2>
            <div className="flex items-center justify-center space-x-4 mb-6 sm:mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-16 sm:w-20 lg:w-24"></div>
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-pulse"></div>
              <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent w-16 sm:w-20 lg:w-24"></div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/20 max-w-2xl sm:max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 relative z-10 font-medium">
                From custom celebration cakes to everyday treats, we create
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                  {' '}
                  everything fresh to order
                </span>
              </p>
            </div>
          </div>
        </ScrollAnimatedSection>

        {/* Product Cards */}
        <div ref={productsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-0">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <div
                key={product.id}
                className={`group relative transition-all duration-700 ${
                  visibleItems.has(index)
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${product.cardGradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg transition-all duration-300 overflow-hidden group hover:-translate-y-1 hover:scale-102 border border-white/40">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${product.gradient} opacity-0 group-hover:opacity-70 transition-all duration-300`}></div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    <div className="text-sm font-semibold text-pink-600 mb-4">{product.price}</div>
                    <button
                      onClick={() => openChatbot(product.productType)}
                      className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-2.5 rounded-xl font-bold hover:scale-105 transition-transform duration-200 shadow"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note Section */}
        <ScrollAnimatedSection animationType="fadeIn" delay={600} className="text-center mt-12 px-2">
          <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/30 max-w-xl mx-auto">
            <div className="relative z-10 flex items-center justify-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500 animate-pulse" />
              <p className="text-gray-700 text-sm font-semibold">
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Note:
                </span>{' '}
                Prices depend on weight and design complexity
              </p>
              <Sparkles className="w-5 h-5 text-pink-500 animate-spin" />
            </div>
          </div>
        </ScrollAnimatedSection>
      </div>
    </section>
  );
};

export default Products;
