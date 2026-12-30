import React, { useState, useEffect } from 'react'

const BackToTop = () => {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="transition-all duration-300 hover:text-[#C8FF5A] cursor-pointer"
          aria-label="Back to top"
        >
          Back to top ↑
        </button>
      )}
    </>
  )
}

export default BackToTop