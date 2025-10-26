import React, { useState, useRef, useEffect } from 'react';

// Example agent data 
const agents = [
  {
    name: "Yoru",
    img: "/Images/yoru.jpeg",
    color: "#5f5cff",
    neon: "#5f5cff",
    backdrop: "bg-gradient-to-br from-[#181828] via-[#23234a] to-[#0f1923]",
  },
  {
    name: "Phoenix",
    img: "/Images/ph.jpeg",
    color: "#ff9800",
    neon: "#ff9800",
    backdrop: "bg-gradient-to-br from-[#181818] via-[#ff9800]/20 to-[#0f1923]",
  },
  {
    name: "Jett",
    img: "/Images/jett.jpeg",
    color: "#00e6ff",
    neon: "#00e6ff",
    backdrop: "bg-gradient-to-br from-[#181818] via-[#00e6ff]/20 to-[#0f1923]",
  },
  {
    name: "Sage",
    img: "/Images/sage.jpeg",
    color: "#00ffb3",
    neon: "#00ffb3",
    backdrop: "bg-gradient-to-br from-[#181818] via-[#00ffb3]/20 to-[#0f1923]",
  },
  {
    name: "Reyna",
    img: "/Images/Reyna.jpeg",
    color: "#ff46c8",
    neon: "#ff46c8",
    backdrop: "bg-gradient-to-br from-[#181818] via-[#ff46c8]/20 to-[#0f1923]",
  },
  {
    name: "Killjoy",
    img: "/Images/killjoy.jpeg",
    color: "#ffe600",
    neon: "#ffe600",
    backdrop: "bg-gradient-to-br from-[#181818] via-[#ffe600]/20 to-[#0f1923]",
  },
];

const AGENTS_PER_VIEW = 3;

const Agents = ({ id }) => {
  const [startIdx, setStartIdx] = useState(0);
  const cardRefs = useRef([]);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    setVisibleCards(Array(AGENTS_PER_VIEW).fill(false));

    const observers = [];
    cardRefs.current.forEach((ref, idx) => {
      if (!ref) return;
      const observer = new window.IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => {
              const updated = [...prev];
              updated[idx] = true;
              return updated;
            });
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(ref);
      observers.push(observer);
    });
    return () => observers.forEach(obs => obs.disconnect());
  }, [startIdx]);

  const visibleAgents = agents.slice(startIdx, startIdx + AGENTS_PER_VIEW);

  const handlePrev = () => {
    setStartIdx(idx => Math.max(0, idx - AGENTS_PER_VIEW));
  };

  const handleNext = () => {
    setStartIdx(idx => Math.min(agents.length - AGENTS_PER_VIEW, idx + AGENTS_PER_VIEW));
  };

  return (
    <section id={id}>
      <div
        className="relative w-full h-screen overflow-hidden mb-[10%] flex items-center justify-center"
        style={{
          backgroundImage: "url('/Images/Valorant Wallpaper 1920x1080.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/Videos/Agent background.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{ filter: "brightness(0.7) blur(2px)" }}
        />
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-[#0f1923]/70 z-0 pointer-events-none" />

        {/* Slide arrows */}
        <button
          className="absolute left-8 top-1/2 -translate-y-1/2 z-20
            bg-transparent border-2 border-[#ff4655] rounded-full p-3
            shadow-[0_0_16px_#ff4655] transition-all duration-200
            hover:scale-110 hover:rotate-[-12deg] hover:border-[#fff]
            focus:outline-none"
          onClick={handlePrev}
          disabled={startIdx === 0}
          aria-label="Previous agents"
          style={{
            opacity: startIdx === 0 ? 0.5 : 1,
            boxShadow: startIdx === 0 ? "none" : "0 0 24px #ff4655",
          }}
        >
          {/* Neon chevron left */}
          <svg width="32" height="32" viewBox="0 0 32 32"
            fill="none"
            stroke={startIdx === 0 ? "#888" : "#ff4655"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: startIdx === 0 ? "none" : "drop-shadow(0 0 8px #ff4655)",
              transition: "filter 0.2s"
            }}
          >
            <polyline points="20 8 12 16 20 24" />
          </svg>
        </button>
        <button
          className="absolute right-8 top-1/2 -translate-y-1/2 z-20
            bg-transparent border-2 border-[#ff4655] rounded-full p-3
            shadow-[0_0_16px_#ff4655] transition-all duration-200
            hover:scale-110 hover:rotate-[12deg] hover:border-[#fff]
            focus:outline-none"
          onClick={handleNext}
          disabled={startIdx + AGENTS_PER_VIEW >= agents.length}
          aria-label="Next agents"
          style={{
            opacity: startIdx + AGENTS_PER_VIEW >= agents.length ? 0.5 : 1,
            boxShadow: startIdx + AGENTS_PER_VIEW >= agents.length ? "none" : "0 0 24px #ff4655",
          }}
        >
          {/* Neon chevron right */}
          <svg width="32" height="32" viewBox="0 0 32 32"
            fill="none"
            stroke={startIdx + AGENTS_PER_VIEW >= agents.length ? "#888" : "#ff4655"}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: startIdx + AGENTS_PER_VIEW >= agents.length ? "none" : "drop-shadow(0 0 8px #ff4655)",
              transition: "filter 0.2s"
            }}
          >
            <polyline points="12 8 20 16 12 24" />
          </svg>
        </button>

        {/* Agent sections */}
        <div className="relative w-[90vw] h-[80vh] flex items-stretch justify-center">
          {visibleAgents.map((agent, i) => (
            <div
              key={agent.name}
              ref={el => cardRefs.current[i] = el}
              className={`relative flex-1 flex flex-col items-center justify-end overflow-hidden group transition-all duration-700
                ${visibleCards[i] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{
                minWidth: 0,
                zIndex: 10 - i,
                boxShadow: `0 0 40px 0 ${agent.neon}80`,
                position: "relative",
              }}
            >
              {/* Futuristic backdrop */}
              <div className={`absolute inset-0 ${agent.backdrop} opacity-80`} />
              {/* Cinematic lighting overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(180deg, ${agent.neon}40 0%, transparent 60%, #0f1923 100%)`,
                  mixBlendMode: "screen",
                }}
              />
              {/* Agent image */}
              <img
                src={agent.img}
                alt={agent.name}
                className="relative z-10 w-3/4 h-auto max-h-[60vh] object-contain drop-shadow-[0_0_40px_var(--neon)]"
                style={{
                  filter: `drop-shadow(0 0 16px ${agent.neon})`,
                  borderRadius: "1.5rem",
                  border: `3px solid ${agent.neon}`,
                  boxShadow: `0 0 40px 0 ${agent.neon}`,
                }}
              />
              {/* Agent name */}
              <div
                className="relative z-10 mt-6 mb-10 text-4xl font-bold uppercase tracking-widest"
                style={{
                  color: agent.neon,
                  fontFamily: "Valorant, sans-serif",
                  textShadow: `0 0 16px ${agent.neon}, 0 0 2px #fff`,
                  letterSpacing: "0.15em",
                }}
              >
                {agent.name}
              </div>
              {/* Slash divider (except last) */}
              {i < visibleAgents.length - 1 && (
                <div
                  className="absolute top-0 right-0 h-full w-12 pointer-events-none transition-transform duration-300 group-hover:scale-x-110"
                  style={{
                    
                    opacity: 0.85,
                    borderRadius: "0 2rem 2rem 0",
                    zIndex: 20,
                  }}
                />
              )}
            </div>
          ))}
          {/* Center lighting transition */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(90deg, #5f5cff40 0%, #ff465540 50%, #00e6ff40 100%)",
              mixBlendMode: "screen",
              zIndex: 5,
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Agents;