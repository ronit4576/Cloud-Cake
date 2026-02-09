import React, { ReactNode } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ScrollAnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animationType?: 'fadeIn' | 'slideUp' | 'slideLeft' | 'slideRight' | 'scale' | 'glow';
  delay?: number;
  threshold?: number;
}

const ScrollAnimatedSection: React.FC<ScrollAnimatedSectionProps> = ({
  children,
  className = '',
  animationType = 'fadeIn',
  delay = 0,
  threshold = 0.1
}) => {
  const { elementRef, isVisible } = useScrollAnimation({ threshold });

  const getAnimationClasses = () => {
    const baseClasses = 'transition-all duration-700 ease-out';
    
    if (!isVisible) {
      switch (animationType) {
        case 'fadeIn':
          return `${baseClasses} opacity-0 transform translate-y-4`;
        case 'slideUp':
          return `${baseClasses} opacity-0 transform translate-y-8`;
        case 'slideLeft':
          return `${baseClasses} opacity-0 transform translate-x-8`;
        case 'slideRight':
          return `${baseClasses} opacity-0 transform -translate-x-8`;
        case 'scale':
          return `${baseClasses} opacity-0 transform scale-95`;
        case 'glow':
          return `${baseClasses} opacity-0 transform scale-98`;
        default:
          return `${baseClasses} opacity-0`;
      }
    }

    switch (animationType) {
      case 'fadeIn':
        return `${baseClasses} opacity-100 transform translate-y-0`;
      case 'slideUp':
        return `${baseClasses} opacity-100 transform translate-y-0`;
      case 'slideLeft':
        return `${baseClasses} opacity-100 transform translate-x-0`;
      case 'slideRight':
        return `${baseClasses} opacity-100 transform translate-x-0`;
      case 'scale':
        return `${baseClasses} opacity-100 transform scale-100`;
      case 'glow':
        return `${baseClasses} opacity-100 transform scale-100 shadow-2xl`;
      default:
        return `${baseClasses} opacity-100`;
    }
  };

  return (
    <div
      ref={elementRef}
      className={`${getAnimationClasses()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimatedSection;