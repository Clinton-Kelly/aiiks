import { useEffect, useState, useRef } from 'react';

interface ScrollSection {
  id: string;
  element: HTMLElement;
  isAnimating: boolean;
  hasAnimated: boolean;
}

export const useHomeScrollEffect = () => {
  const [sections, setSections] = useState<ScrollSection[]>([]);
  const observerRef = useRef<IntersectionObserver>();

  useEffect(() => {
    // Find all sections with data-scroll-section attribute
    const sectionElements = document.querySelectorAll('[data-scroll-section]');
    const initialSections: ScrollSection[] = Array.from(sectionElements).map((el) => ({
      id: el.getAttribute('data-scroll-section') || '',
      element: el as HTMLElement,
      isAnimating: false,
      hasAnimated: false
    }));
    
    setSections(initialSections);

    // Create intersection observer for smooth animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = initialSections.find(s => s.element === entry.target);
          if (section && entry.isIntersecting && !section.hasAnimated) {
            section.element.classList.add('scroll-reveal-active');
            section.hasAnimated = true;
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -20% 0px'
      }
    );

    // Observe all sections
    initialSections.forEach((section) => {
      observerRef.current?.observe(section.element);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return { sections };
};