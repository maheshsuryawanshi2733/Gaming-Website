import { Link } from "react-router-dom";

// Helper function for smooth scroll
const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

const Header = () => {
  const toggleMobileMenu = () => {
    const mobileMenu = document.getElementById("mobileMenu");
    mobileMenu.classList.toggle('hidden');
  }

  return (
    <header
      className="py-5 px-8 flex justify-between items-center sticky top-0 z-50 w-full border-b border-[#f50014] bg-[#0f1923] neon-glow-header"
      style={{ fontFamily: 'Valorant, sans-serif' }}
    >
      {/* Left section: Valorant Logo */}
      <div className="flex items-center gap-6">
        {/* Valorant SVG Logo */}
        <img
          className="h-20 w-auto object-contain"
          src="/Images/valorant logo.jpeg"
          alt="Valorant Logo"
        />
        <span
          style={{ fontFamily: 'Valorant, sans-serif', fontSize: '2rem', color: '#ece8e1', letterSpacing: '0.2em' }}
          className="hidden md:inline-block select-none"
        >
          
        </span>
        <nav className="hidden md:flex gap-8 items-center">
          <button onClick={() => scrollToSection('hero')} className="relative uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#ff4655] after:left-0 after:bottom-0 after:transition-all hover:after:w-full bg-transparent border-none">
            Home
          </button>
          <button onClick={() => scrollToSection('agents')} className="relative uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#ff4655] after:left-0 after:bottom-0 after:transition-all hover:after:w-full bg-transparent border-none">
            Agents
          </button>
          <button onClick={() => scrollToSection('maps')} className="relative uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#ff4655] after:left-0 after:bottom-0 after:transition-all hover:after:w-full bg-transparent border-none">
            Maps
          </button>
          <button onClick={() => scrollToSection('store')} className="relative uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-[#ff4655] after:left-0 after:bottom-0 after:transition-all hover:after:w-full bg-transparent border-none">
            Store
          </button>
        </nav>
      </div>

      {/* Right section: Play Now Button */}
      <div className="hidden md:flex items-center gap-4">
        <button
          className="h-9 px-8 bg-[#ff4655] text-[#ece8e1] rounded font-bold uppercase tracking-widest hover:bg-[#d32f2f] transition-all duration-300"
          onClick={() => scrollToSection('agents')}
        >
          Play Now
        </button>
      </div>

      {/* Mobile menu button */}
      <button onClick={toggleMobileMenu} className="text-3xl p-2 md:hidden text-[#ff4655]">
        <i className='bx bx-menu'></i>
      </button>

      {/* Mobile menu */}
      <div id="mobileMenu" className="hidden fixed top-16 left-0 right-0 bg-[#0f1923] p-6 md:hidden z-50">
        <nav className="flex flex-col gap-6 items-center">
          <button onClick={() => {scrollToSection('hero'); toggleMobileMenu();}} className="uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 bg-transparent border-none">
            Home
          </button>
          <button onClick={() => {scrollToSection('agents'); toggleMobileMenu();}} className="uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 bg-transparent border-none">
            Agents
          </button>
          <button onClick={() => {scrollToSection('maps'); toggleMobileMenu();}} className="uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 bg-transparent border-none">
            Maps
          </button>
          <button onClick={() => {scrollToSection('store'); toggleMobileMenu();}} className="uppercase font-bold text-[#ece8e1] tracking-widest hover:text-[#ff4655] transition-colors duration-300 bg-transparent border-none">
            Store
          </button>
        </nav>
        <button
          className="w-full mt-6 py-3 bg-[#ff4655] text-[#ece8e1] rounded font-bold uppercase tracking-widest hover:bg-[#d32f2f] transition-all duration-300"
          onClick={() => {scrollToSection('agents'); toggleMobileMenu();}}
        >
          Play Now
        </button>
      </div>
    </header>
  );
}

export default Header;