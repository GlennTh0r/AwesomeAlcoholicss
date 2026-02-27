import React, { useState, useEffect } from 'react';
import { Lock, ChevronDown, X, Beer, Coins, ArrowRight, BookOpen, LineChart, Calendar, Twitter, Send, Copy, Menu } from 'lucide-react';

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Select your current status...');
  const [copied, setCopied] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight <= 0) return; 
      const scroll = totalScroll / windowHeight;
      setScrollProgress(scroll * 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStatusChange = (value, label) => {
    setSelectedStatus(label);
    setIsDropdownOpen(false);
    
    if (value === 'x') {
      window.open('https://x.com/i/communities/2027120312647594030', '_blank');
    } else if (value === 'swap') {
      window.open('https://raydium.io/swap/', '_blank');
    } else if (value === 'chart') {
      window.open('https://dexscreener.com', '_blank');
    }
  };

  const copyCA = () => {
    document.execCommand('copy'); // Fallback for clipboard
    navigator.clipboard.writeText("0xAA...BEER");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-[100dvh] font-sans text-[#696969] relative bg-[#f8f9fa] overflow-x-hidden">
      {/* Custom Styles for Beer Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes rise {
          0% { bottom: 0; opacity: 0; transform: translateX(0px); }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { bottom: 100%; opacity: 0; transform: translateX(15px); }
        }
        .bubble {
          position: absolute;
          background: rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          animation: rise infinite ease-in;
        }
        .foam {
          position: absolute;
          top: -15px;
          left: -5%;
          right: -5%;
          height: 35px;
          background: #FFF9E6;
          border-radius: 40% 60% 50% 40% / 50% 50% 60% 40%;
          opacity: 0.95;
          filter: blur(1px);
          animation: foam-wobble 4s ease-in-out infinite alternate;
        }
        @keyframes foam-wobble {
          0% { border-radius: 40% 60% 50% 40% / 50% 50% 60% 40%; transform: translateY(0); }
          100% { border-radius: 60% 40% 40% 60% / 60% 40% 50% 50%; transform: translateY(-3px); }
        }
        .shine {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 10%;
          width: 15%;
          background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-15deg);
          pointer-events: none;
        }
      `}} />

      {/* Beer Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute bottom-0 left-0 right-0 w-full bg-[#FBB117] transition-all duration-150 ease-out"
          style={{ height: `${scrollProgress}%` }}
        >
          {scrollProgress > 1 && <div className="foam"></div>}
          <div className="shine"></div>
          {[...Array(25)].map((_, i) => (
            <div 
              key={i} 
              className="bubble"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 12 + 4}px`,
                height: `${Math.random() * 12 + 4}px`,
                animationDuration: `${Math.random() * 2 + 2}s`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              
              {/* Logo */}
              <div className="flex items-center space-x-2 sm:space-x-3 cursor-pointer">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#696969] flex items-center justify-center border-2 border-[#EFBF04] shrink-0">
                  <span className="text-[#EFBF04] font-black text-sm sm:text-xl">AA</span>
                </div>
                <span className="text-lg sm:text-2xl font-black text-[#696969] tracking-tight whitespace-nowrap">
                  Awesome<span className="text-[#EFBF04]">Alcoholics</span>
                </span>
              </div>

              {/* Desktop Nav Links */}
              <div className="hidden md:flex items-center space-x-8">
                <button 
                  onClick={() => setActiveModal('howToBuy')}
                  className="text-[#696969] hover:text-[#EFBF04] active:text-[#EFBF04] font-semibold transition-colors flex items-center gap-2"
                >
                  Drink Recipes (How to Buy)
                </button>
                <button 
                  onClick={() => setActiveModal('tokenomics')}
                  className="text-[#696969] hover:text-[#EFBF04] active:text-[#EFBF04] font-semibold transition-colors flex items-center gap-2"
                >
                  Bar Tab (Tokenomics)
                </button>
                
                <button 
                  onClick={() => window.open('https://raydium.io/swap/', '_blank')}
                  className="bg-[#EFBF04] hover:bg-[#dcae03] text-[#333333] px-6 py-2 rounded-md font-black transition-colors border-b-4 border-[#b89203] active:border-b-0 active:translate-y-1 shadow-lg shrink-0"
                >
                  Apply (Buy)
                </button>
              </div>

              {/* Mobile Nav Controls */}
              <div className="md:hidden flex items-center space-x-2 sm:space-x-3">
                <button 
                  onClick={() => window.open('https://raydium.io/swap/', '_blank')}
                  className="bg-[#EFBF04] active:bg-[#dcae03] text-[#333333] px-3 sm:px-4 py-2 rounded-md font-black transition-colors border-b-4 border-[#b89203] active:border-b-0 active:translate-y-1 shadow-sm text-xs sm:text-sm whitespace-nowrap"
                >
                  Apply (Buy)
                </button>
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-1 sm:p-2 text-[#696969] active:bg-gray-100 rounded-lg transition-colors shrink-0"
                >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b-4 border-[#EFBF04] shadow-2xl flex flex-col p-4 space-y-2 z-50">
              <button 
                onClick={() => { setActiveModal('howToBuy'); setIsMobileMenuOpen(false); }}
                className="w-full text-left p-4 text-[#696969] active:bg-[#f8f9fa] active:text-[#EFBF04] font-bold rounded-lg transition-colors flex items-center"
              >
                <Beer size={20} className="mr-3 text-[#EFBF04]" /> Drink Recipes (How to Buy)
              </button>
              <button 
                onClick={() => { setActiveModal('tokenomics'); setIsMobileMenuOpen(false); }}
                className="w-full text-left p-4 text-[#696969] active:bg-[#f8f9fa] active:text-[#EFBF04] font-bold rounded-lg transition-colors flex items-center"
              >
                <Coins size={20} className="mr-3 text-[#EFBF04]" /> Bar Tab (Tokenomics)
              </button>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <main className="max-w-5xl mx-auto px-4 pt-4 flex flex-col items-center justify-start text-center">
          
          <div className="bg-white/50 backdrop-blur-xl p-8 md:p-16 rounded-3xl shadow-2xl border border-white/60 w-full relative z-20">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-3xl"></div>

            <h1 className="text-5xl md:text-7xl font-black text-[#333333] tracking-tight mb-8 leading-tight drop-shadow-sm relative z-10">
              Connection is the <span className="text-[#EFBF04] underline decoration-[6px] underline-offset-8">opposite</span> of addiction.
            </h1>
            
            <p className="text-2xl md:text-3xl text-[#696969] italic font-serif mb-16 font-semibold drop-shadow-sm relative z-10">
              "Crack a beer with a friend and relax, it's better for you."
            </p>

            <div className="w-full max-w-2xl mx-auto relative group shadow-2xl rounded-lg z-10">
              <div className="flex flex-col sm:flex-row rounded-lg border-2 border-[#EFBF04] bg-white">
                <div className="bg-[#4a4a4a] text-[#EFBF04] px-8 py-5 flex items-center justify-center sm:w-1/3 rounded-t-[6px] sm:rounded-t-none sm:rounded-l-[6px]">
                  <span className="text-2xl font-black tracking-wide">I Am...</span>
                </div>
                
                <div 
                  className="bg-white relative flex-1 flex items-center cursor-pointer rounded-b-[6px] sm:rounded-b-none sm:rounded-r-[6px]"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <div className="w-full py-5 pl-6 pr-12 text-[#696969] font-medium text-lg md:text-xl flex justify-between items-center select-none overflow-hidden">
                    <span className="truncate">{selectedStatus}</span>
                    <div className={`absolute right-6 pointer-events-none text-[#EFBF04] transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown size={28} strokeWidth={3} />
                    </div>
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50">
                      <div 
                        onClick={(e) => { e.stopPropagation(); handleStatusChange('x', 'Looking for an Awesome Alcoholic'); }}
                        className={`px-6 py-5 hover:bg-[#f8f9fa] active:bg-gray-100 font-semibold transition-colors border-b border-gray-100 ${selectedStatus === 'Looking for an Awesome Alcoholic' ? 'bg-[#f8f9fa] text-[#EFBF04]' : 'text-[#696969]'}`}
                      >
                        Looking for an Awesome Alcoholic
                      </div>
                      <div 
                        onClick={(e) => { e.stopPropagation(); handleStatusChange('chart', 'Admitting I am powerless over the chart'); }}
                        className={`px-6 py-5 hover:bg-[#f8f9fa] active:bg-gray-100 font-semibold transition-colors border-b border-gray-100 ${selectedStatus === 'Admitting I am powerless over the chart' ? 'bg-[#f8f9fa] text-[#EFBF04]' : 'text-[#696969]'}`}
                      >
                        Admitting I am powerless over the chart
                      </div>
                      <div 
                        onClick={(e) => { e.stopPropagation(); handleStatusChange('swap', 'Ordering another round on Raydium'); }}
                        className={`px-6 py-5 hover:bg-[#f8f9fa] active:bg-gray-100 font-semibold transition-colors ${selectedStatus === 'Ordering another round on Raydium' ? 'bg-[#f8f9fa] text-[#EFBF04]' : 'text-[#696969]'}`}
                      >
                        Ordering another round on Raydium
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

          <div className="mt-8 mb-24 flex flex-col items-center text-[#696969] uppercase tracking-widest text-xs font-bold opacity-90 bg-white/70 px-6 py-4 rounded-full backdrop-blur-md shadow-md z-10">
            <span>Scroll to fill your beer</span>
            <ChevronDown size={24} className="mt-2 animate-bounce text-[#EFBF04]" />
          </div>

        </main>

        {/* Content Section */}
        <section className="w-full max-w-5xl mx-auto px-4 pb-32 z-20 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-6 border-t-4 border-[#333333] flex flex-col transition-transform hover:-translate-y-2 duration-300">
              <div className="w-12 h-12 bg-[#EFBF04]/10 rounded-xl flex items-center justify-center mb-4 text-[#EFBF04]">
                <BookOpen size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-black text-[#333333] mb-3">For The Newcomer</h3>
              <p className="text-[#696969] text-sm font-medium leading-relaxed mb-6 flex-grow">
                New to the bottle? Or the blockchain? Read our guide on how to mix drinks and diversify portfolios simultaneously.
              </p>
              <button 
                onClick={() => setActiveModal('twelveSteps')} 
                className="text-[#333333] text-sm font-bold flex items-center gap-2 hover:text-[#EFBF04] active:scale-95 transition-all group w-fit py-2"
              >
                Read the 12 Steps <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-6 border-t-4 border-[#333333] flex flex-col transition-transform hover:-translate-y-2 duration-300">
              <div className="w-12 h-12 bg-[#EFBF04]/10 rounded-xl flex items-center justify-center mb-4 text-[#EFBF04]">
                <LineChart size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-black text-[#333333] mb-3">For Professionals</h3>
              <p className="text-[#696969] text-sm font-medium leading-relaxed mb-6 flex-grow">
                Are you a bartender or a market maker? Learn how we facilitate liquidity in both markets efficiently.
              </p>
              <button 
                onClick={() => window.open('https://raydium.io/swap/', '_blank')} 
                className="text-[#333333] text-sm font-bold flex items-center gap-2 hover:text-[#EFBF04] active:scale-95 transition-all group w-fit py-2"
              >
                Add Liquidity <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-6 border-t-4 border-[#333333] flex flex-col transition-transform hover:-translate-y-2 duration-300">
              <div className="w-12 h-12 bg-[#EFBF04]/10 rounded-xl flex items-center justify-center mb-4 text-[#EFBF04]">
                <Calendar size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl font-black text-[#333333] mb-3">Daily Reflections</h3>
              <p className="text-[#696969] text-sm font-medium leading-relaxed mb-6 flex-grow">
                Start your day with a hangov... er, I mean, a bullish sentiment analysis and a cup of coffee.
              </p>
              <button 
                onClick={() => window.open('https://dexscreener.com', '_blank')} 
                className="text-[#333333] text-sm font-bold flex items-center gap-2 hover:text-[#EFBF04] active:scale-95 transition-all group w-fit py-2"
              >
                View Today's Chart <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#1a1a1a] border-t-4 border-[#EFBF04] pt-16 pb-8 relative z-30 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
              
              {/* Brand & CA Column */}
              <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#333333] flex items-center justify-center border-2 border-[#EFBF04]">
                    <span className="text-[#EFBF04] font-black text-2xl">AA</span>
                  </div>
                  <span className="text-3xl font-black text-white tracking-tight">
                    Awesome<span className="text-[#EFBF04]">Alcoholics</span>
                  </span>
                </div>
                
                <p className="text-gray-400 mb-6 font-medium">
                  The only token where cracking a cold one is a solid investment strategy.
                </p>

                <div 
                  onClick={copyCA}
                  className="bg-[#2a2a2a] hover:bg-[#333333] border border-gray-700 transition-colors cursor-pointer rounded-lg p-4 flex items-center gap-4 w-full max-w-sm"
                >
                  <div className="flex-grow">
                    <p className="text-xs text-[#EFBF04] font-bold uppercase tracking-wider mb-1">Contract Address</p>
                    <p className="text-gray-300 font-mono text-sm truncate">0xAA...BEER</p>
                  </div>
                  <div className="text-gray-400">
                    {copied ? <span className="text-[#EFBF04] text-xs font-bold">COPIED!</span> : <Copy size={20} />}
                  </div>
                </div>
              </div>

              {/* Links Column */}
              <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
                <h4 className="text-white font-black text-xl mb-6">The Bar Menu</h4>
                <ul className="space-y-4">
                  <li><button onClick={() => setActiveModal('howToBuy')} className="text-gray-400 hover:text-[#EFBF04] transition-colors font-medium">How to Buy (Recipes)</button></li>
                  <li><button onClick={() => setActiveModal('tokenomics')} className="text-gray-400 hover:text-[#EFBF04] transition-colors font-medium">Tokenomics (Bar Tab)</button></li>
                  <li><button onClick={() => setActiveModal('twelveSteps')} className="text-gray-400 hover:text-[#EFBF04] transition-colors font-medium">12 Steps to Recovery</button></li>
                </ul>
              </div>

              {/* Socials Column */}
              <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                <h4 className="text-white font-black text-xl mb-6">Join the Support Group</h4>
                <div className="flex gap-4">
                  <a href="https://x.com/i/communities/2027120312647594030" target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#2a2a2a] hover:bg-[#EFBF04] hover:text-[#1a1a1a] text-white rounded-xl flex items-center justify-center transition-all hover:-translate-y-1">
                    <Twitter size={24} />
                  </a>
                  <a href="https://raydium.io/swap/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#2a2a2a] hover:bg-[#EFBF04] hover:text-[#1a1a1a] text-white rounded-xl flex items-center justify-center transition-all hover:-translate-y-1 font-black text-sm">
                    SWAP
                  </a>
                  <a href="https://dexscreener.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#2a2a2a] hover:bg-[#EFBF04] hover:text-[#1a1a1a] text-white rounded-xl flex items-center justify-center transition-all hover:-translate-y-1 font-black text-sm">
                    DEX
                  </a>
                </div>
              </div>

            </div>

            <div className="mt-16 pt-8 border-t border-gray-800 text-center flex flex-col items-center">
              <p className="text-gray-500 text-xs max-w-3xl leading-relaxed mb-4">
                $AA is a meme coin with no intrinsic value or expectation of financial return. There is no formal team or roadmap. The coin is completely useless and for entertainment purposes only. Do not risk money you cannot afford to lose. If you actually have a drinking problem, please seek real professional help, not a Solana meme coin.
              </p>
              <p className="text-gray-600 text-sm font-bold">
                © {new Date().getFullYear()} Awesome Alcoholics. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      {/* How to Buy Modal */}
      {activeModal === 'howToBuy' && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(239,191,4,0.25)] max-w-lg w-full p-8 border border-[#EFBF04]/30 relative transform transition-all">
            <button 
              onClick={() => setActiveModal(null)} 
              className="absolute top-4 right-4 text-[#696969] hover:text-[#EFBF04] transition-colors p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <X size={24} />
            </button>
            
            <div className="flex items-center justify-center w-16 h-16 bg-[#EFBF04]/10 rounded-full mx-auto mb-6 text-[#EFBF04]">
              <Beer size={32} />
            </div>
            
            <h2 className="text-3xl font-black text-center text-[#333333] mb-6">Drink Recipes</h2>
            <p className="text-center text-[#696969] font-semibold mb-8">(How to Buy $AA)</p>
            
            <div className="space-y-4 text-left">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#EFBF04]">
                <h3 className="font-bold text-[#4a4a4a]">1. Create a Wallet</h3>
                <p className="text-sm text-[#696969] mt-1">Download Phantom or your wallet of choice from the app store or google chrome extension.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#EFBF04]">
                <h3 className="font-bold text-[#4a4a4a]">2. Get Some SOL</h3>
                <p className="text-sm text-[#696969] mt-1">Have SOL in your wallet to switch to $AA. If you don't have any SOL, you can buy directly on phantom.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#EFBF04]">
                <h3 className="font-bold text-[#4a4a4a]">3. Go to Raydium</h3>
                <p className="text-sm text-[#696969] mt-1">Connect to Raydium. Paste the $AA token address into Raydium, select AA, and confirm.</p>
              </div>
            </div>
            
            <button 
              onClick={() => setActiveModal(null)}
              className="w-full mt-8 bg-[#EFBF04] hover:bg-[#dcae03] text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95"
            >
              Cheers, Let's Drink
            </button>
          </div>
        </div>
      )}

      {/* Tokenomics Modal */}
      {activeModal === 'tokenomics' && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(239,191,4,0.25)] max-w-lg w-full p-8 border border-[#EFBF04]/30 relative transform transition-all">
            <button 
              onClick={() => setActiveModal(null)} 
              className="absolute top-4 right-4 text-[#696969] hover:text-[#EFBF04] transition-colors p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <X size={24} />
            </button>
            
            <div className="flex items-center justify-center w-16 h-16 bg-[#696969]/10 rounded-full mx-auto mb-6 text-[#696969]">
              <Coins size={32} />
            </div>
            
            <h2 className="text-3xl font-black text-center text-[#333333] mb-6">The Bar Tab</h2>
            <p className="text-center text-[#696969] font-semibold mb-8">($AA Tokenomics)</p>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-[#f8f9fa] p-6 rounded-xl border border-gray-200">
                <p className="text-4xl font-black text-[#EFBF04]">0%</p>
                <p className="text-sm font-bold text-[#696969] mt-2 uppercase tracking-wide">Buy/Sell Tax</p>
              </div>
              <div className="bg-[#f8f9fa] p-6 rounded-xl border border-gray-200">
                <p className="text-4xl font-black text-[#EFBF04]">1B</p>
                <p className="text-sm font-bold text-[#696969] mt-2 uppercase tracking-wide">Total Supply</p>
              </div>
              <div className="bg-[#f8f9fa] p-6 rounded-xl border border-gray-200 col-span-2">
                <p className="text-3xl font-black text-[#EFBF04]">100% BURNED</p>
                <p className="text-sm font-bold text-[#696969] mt-2 uppercase tracking-wide">Liquidity Locked & Mint Revoked</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-[#696969]">Contract Address:</span>
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-md cursor-pointer hover:bg-gray-200 transition-colors">
                <span className="text-xs text-gray-500 font-mono">0xAA...BEER</span>
                <Lock size={12} className="text-[#EFBF04]"/>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 12 Steps Full-Screen Takeover Modal (DARK CONFESSIONAL UPGRADE) */}
      {activeModal === 'twelveSteps' && (
        <div className="fixed inset-0 bg-[#1a1a1a] z-50 overflow-y-auto">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[500px] bg-[#EFBF04]/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
            
            <div className="sticky top-4 flex justify-end z-20">
              <button 
                onClick={() => setActiveModal(null)} 
                className="bg-[#333333] text-[#EFBF04] hover:bg-[#EFBF04] hover:text-[#333333] transition-colors p-3 rounded-full shadow-2xl border border-[#EFBF04]/30 hover:scale-105 active:scale-95 flex items-center gap-2 font-black"
              >
                <span className="hidden sm:inline">Back to the Bar</span>
                <X size={24} strokeWidth={3} />
              </button>
            </div>

            <div className="text-center mb-16 mt-8">
              <div className="w-24 h-24 bg-[#333333] border-2 border-[#EFBF04] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(239,191,4,0.15)] text-[#EFBF04]">
                <BookOpen size={48} strokeWidth={2} />
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
                12 Steps to <span className="text-[#EFBF04]">Recovery</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 font-serif italic max-w-2xl mx-auto border-y border-gray-800 py-6">
                "If we can't fix your portfolio, at least we can fix you a drink."
              </p>
            </div>

            <div className="space-y-6 pb-20">
              {[
                "We admitted we were powerless over the chart—that our portfolios had become unmanageable.",
                "Came to believe that a Bull Market greater than our bags could restore us to profitability.",
                "Made a decision to turn our seed phrases and our liquidity over to the care of the Blockchain as we understood it.",
                "Made a searching and fearless on-chain inventory of our rugged shitcoins.",
                "Admitted to Crypto Twitter, to ourselves, and to the group chat the exact nature of our FOMO buys.",
                "Were entirely ready to have the dev team deliver on literally any roadmap promise.",
                "Humbly asked the whales to stop dumping on our heads.",
                "Made a list of all family members we shilled at Thanksgiving, and became willing to dodge their phone calls.",
                "Airdropped worthless meme tokens to such people wherever possible, except when the gas fees were too high.",
                "Continued to check DexScreener every 4 minutes and when we were liquidated, promptly deleted the app.",
                "Sought through Discord and Telegram to improve our conscious contact with the Devs, praying only for inside alpha and the liquidity to ape in.",
                "Having had a massive 100x awakening as the result of these Steps, we tried to shill this message to normies, and to diamond-hand these bags in all our affairs."
              ].map((step, index) => (
                <div key={index} className="bg-[#2a2a2a] p-6 md:p-8 rounded-2xl shadow-xl border border-[#333333] border-l-8 border-l-[#EFBF04] flex gap-6 items-start hover:-translate-y-1 transition-transform duration-300">
                  <span className="text-5xl md:text-6xl font-black text-[#EFBF04]/10 leading-none min-w-[60px] md:min-w-[80px]">
                    {index + 1}
                  </span>
                  <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed pt-2">
                    {step}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
