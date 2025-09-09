import { useEffect, useRef, useCallback } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  animationClass?: string;
  staggerDelay?: number;
}

export const useAdvancedScrollAnimation = (
  options: ScrollAnimationOptions = {}
) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -10% 0px',
    animationClass = 'scroll-reveal-active',
    staggerDelay = 100
  } = options;

  const observerRef = useRef<IntersectionObserver>();
  const elementsRef = useRef<Set<Element>>(new Set());

  const addElement = useCallback((element: Element) => {
    if (element && !elementsRef.current.has(element)) {
      elementsRef.current.add(element);
      observerRef.current?.observe(element);
    }
  }, []);

  const removeElement = useCallback((element: Element) => {
    if (element && elementsRef.current.has(element)) {
      elementsRef.current.delete(element);
      observerRef.current?.unobserve(element);
    }
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            
            // Add staggered animation delay
            const delay = index * staggerDelay;
            
            setTimeout(() => {
              element.classList.add(animationClass);
              
              // Add specific animation classes based on element type
              if (element.hasAttribute('data-scroll-up')) {
                element.classList.add('animate-slide-up-reveal');
              } else if (element.hasAttribute('data-scroll-down')) {
                element.classList.add('animate-slide-down-reveal');
              } else if (element.hasAttribute('data-scroll-left')) {
                element.classList.add('animate-slide-left-reveal');
              } else if (element.hasAttribute('data-scroll-right')) {
                element.classList.add('animate-slide-right-reveal');
              } else if (element.hasAttribute('data-scroll-scale')) {
                element.classList.add('animate-scale-reveal');
              } else if (element.hasAttribute('data-scroll-fade')) {
                element.classList.add('animate-fade-reveal');
              } else {
                element.classList.add('animate-fade-up-reveal');
              }
            }, delay);
            
            // Stop observing once animated
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    // Auto-detect elements with scroll animation attributes
    const autoElements = document.querySelectorAll(
      '[data-scroll-section], [data-scroll-up], [data-scroll-down], [data-scroll-left], [data-scroll-right], [data-scroll-scale], [data-scroll-fade]'
    );
    
    autoElements.forEach(element => {
      addElement(element);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
      elementsRef.current.clear();
    };
  }, [threshold, rootMargin, animationClass, staggerDelay, addElement]);

  return {
    addElement,
    removeElement,
    observer: observerRef.current
  };
};