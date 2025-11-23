import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearch(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/browse' },
    { name: 'TV Shows', path: '/browse/tv' },
    { name: 'Movies', path: '/browse/movies' },
    { name: 'New & Popular', path: '/browse/new' },
    { name: 'My List', path: '/browse/mylist' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left Section */}
        <div className="flex items-center space-x-8">
          {/* Logo */}
          <Link to="/browse">
            <svg viewBox="0 0 111 30" className="h-6 w-auto fill-[#E50914]">
              <path d="M105.06233,14.2806261 L110.999156,30 L105.075024,30 L99.1388839,14.2806261 L105.06233,14.2806261 Z M90.4686475,14.2806261 L91.5665017,17.8045557 L93.6975224,14.2806261 L98.1290446,14.2806261 L93.4897491,21.8846736 L98.1290446,30 L93.6975224,30 L91.5665017,26.4759704 L89.4354809,30 L84.9039587,30 L89.5432542,21.8846736 L84.9039587,14.2806261 L90.4686475,14.2806261 Z M81.9055207,26.93692 C77.7186241,26.93692 74.2920218,23.5103177 74.2920218,19.3234211 C74.2920218,15.1365245 77.7186241,11.7099222 81.9055207,11.7099222 C86.0924173,11.7099222 89.5190196,15.1365245 89.5190196,19.3234211 C89.5190196,23.5103177 86.0924173,26.93692 81.9055207,26.93692 Z M81.9055207,24.1838689 C84.4689061,24.1838689 86.5474431,22.1053319 86.5474431,19.5419465 C86.5474431,16.9785611 84.4689061,14.9000241 81.9055207,14.9000241 C79.3421353,14.9000241 77.2635983,16.9785611 77.2635983,19.5419465 C77.2635983,22.1053319 79.3421353,24.1838689 81.9055207,24.1838689 Z M68.6861676,14.2806261 L73.5190196,14.2806261 L73.5190196,26.93692 L68.6861676,26.93692 L68.6861676,14.2806261 Z M68.6861676,6.10394 L73.5190196,6.10394 L73.5190196,11.3481511 L68.6861676,11.3481511 L68.6861676,6.10394 Z M52.1688551,14.2806261 L56.9659003,14.2806261 L56.9659003,17.1175696 C57.9378026,15.2411755 60.0203921,13.8598883 62.9449681,13.8598883 C67.4164283,13.8598883 69.4866946,16.7844643 69.4866946,21.2559245 L69.4866946,26.93692 L64.6538426,26.93692 L64.6538426,22.1231019 C64.6538426,19.5419465 63.6104695,18.3677678 61.5402032,18.3677678 C59.4699369,18.3677678 57.9378026,19.9418465 57.9378026,22.5230019 L57.9378026,26.93692 L52.1688551,26.93692 L52.1688551,14.2806261 Z M38.4583702,19.5419465 C38.4583702,15.1365245 41.9532064,11.7099222 46.843915,11.7099222 C50.1456163,11.7099222 52.6775943,13.2840009 54.0588815,15.6621528 L50.3393197,18.0770291 C49.6979551,16.7844643 48.4237764,15.9532019 46.843915,15.9532019 C44.2807296,15.9532019 42.3328866,17.9010449 42.3328866,20.4642303 C42.3328866,23.0274157 44.2807296,24.9752587 46.843915,24.9752587 C48.4237764,24.9752587 49.6979551,24.1439963 50.3393197,22.8514315 L54.0588815,25.2663078 C52.6775943,27.6444597 50.1456163,29.2185384 46.843915,29.2185384 C41.9532064,29.2185384 38.4583702,25.7918415 38.4583702,21.3864195 L38.4583702,19.5419465 Z M28.8766584,11.7099222 L33.7095104,11.7099222 L33.7095104,26.93692 L28.8766584,26.93692 L28.8766584,24.1838689 C27.6024797,26.0602631 25.5322134,27.4415503 22.4707521,27.4415503 C17.8768902,27.4415503 14.5751889,24.3800889 14.5751889,19.9418465 L14.5751889,11.7099222 L19.4080409,11.7099222 L19.4080409,18.6420534 C19.4080409,21.2231245 20.5187402,22.3338238 22.5890065,22.3338238 C24.6592728,22.3338238 26.1278598,20.7597451 26.1278598,18.1785897 L26.1278598,11.7099222 L28.8766584,11.7099222 Z M4.78114163,12 L9.61399365,12 L9.61399365,26.93692 L4.78114163,26.93692 L4.78114163,24.1838689 C3.50696293,26.0602631 1.43669666,27.4415503 -1.62476471,27.4415503 L-1.62476471,22.6086983 C1.00642066,22.6086983 2.87281445,20.7597451 2.87281445,18.1785897 L2.87281445,12 L4.78114163,12 Z" />
            </svg>
          </Link>

          {/* Nav Links */}
          <ul className="hidden md:flex items-center space-x-5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-gray-300 ${
                    location.pathname === link.path ? 'text-white' : 'text-gray-400'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-6">
          {/* Search */}
          {showSearch ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Titles, people, genres"
                className="bg-black/80 border border-white text-white px-4 py-1 w-64 focus:outline-none"
                autoFocus
                onBlur={() => {
                  if (!searchQuery) setShowSearch(false);
                }}
              />
            </form>
          ) : (
            <button
              onClick={() => setShowSearch(true)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          {/* Profile */}
          <div className="flex items-center space-x-2 cursor-pointer group">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-8 h-8 rounded"
            />
            <ChevronDown className="w-4 h-4 text-white group-hover:rotate-180 transition-transform" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;