import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-primary">
            생성형 AI 가이드
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition">
              홈
            </Link>
            <button
              onClick={() => scrollToSection('tools')}
              className="text-gray-700 hover:text-primary transition"
            >
              툴 소개
            </button>
            <button
              onClick={() => scrollToSection('start')}
              className="text-gray-700 hover:text-primary transition"
            >
              시작하기
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-gray-700 hover:text-primary transition"
            >
              프로젝트
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-primary"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary transition px-4 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                홈
              </Link>
              <button
                onClick={() => scrollToSection('tools')}
                className="text-left text-gray-700 hover:text-primary transition px-4 py-2"
              >
                툴 소개
              </button>
              <button
                onClick={() => scrollToSection('start')}
                className="text-left text-gray-700 hover:text-primary transition px-4 py-2"
              >
                시작하기
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-left text-gray-700 hover:text-primary transition px-4 py-2"
              >
                프로젝트
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
