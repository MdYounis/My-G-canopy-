import React, { useState } from 'react';
import { Sprout, Menu, PlayCircle, BookOpen, Users, Gift, Award, ArrowRight, CheckCircle2, ChevronDown, ArrowUp, Youtube, Instagram, MessageCircle, Send, ShieldCheck, ChevronRight, LogIn } from 'lucide-react';

interface LandingPageProps {
  onStartJoin: () => void;
  onStartLogin: () => void;
}

export default function LandingPage({ onStartJoin, onStartLogin }: LandingPageProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#B7FF2A] selection:text-black font-sans overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#B7FF2A] to-[#8fe015] flex items-center justify-center">
              <Sprout className="text-black w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">THE GROWTH</h1>
              <span className="text-[10px] text-[#B7FF2A] font-mono tracking-widest block uppercase">C A N O P Y</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#how-it-works" className="hover:text-white transition">How it Works</a>
            <a href="#philosophy" className="hover:text-white transition">Philosophy</a>
            <a href="#rewards" className="hover:text-white transition">Rewards</a>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={onStartLogin} className="hidden md:flex text-sm font-semibold text-white hover:text-[#B7FF2A] transition flex items-center gap-2">
              <LogIn className="w-4 h-4" /> Sign In
            </button>
            <button onClick={onStartJoin} className="bg-[#B7FF2A] text-black text-sm font-bold px-6 py-2.5 rounded-full hover:bg-[#a3e600] transition shadow-[0_0_20px_rgba(183,255,42,0.2)]">
              Join Now
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        
        {/* HERO SECTION */}
        <section className="relative pt-20 pb-32 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-[#B7FF2A]/30 mb-8 shadow-[0_0_20px_rgba(183,255,42,0.1)]">
              <Award className="w-4 h-4 text-[#B7FF2A]" />
              <span className="text-xs font-bold text-gray-300 tracking-wider">AN EXCLUSIVE GROWTH COMMUNITY</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1]">
              Grow Your Network.<br />
              Unlock Real Rewards.<br />
              <span className="text-[#B7FF2A]">Build Your Canopy.</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Join an exclusive learning and growth community where education, networking and rewards come together through our unique <strong className="text-white">Upward Tree Matrix</strong>.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button onClick={onStartJoin} className="w-full sm:w-auto bg-[#B7FF2A] text-black font-extrabold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#a3e600] transition shadow-[0_0_30px_rgba(183,255,42,0.3)] hover:scale-105 active:scale-95 duration-200">
                Join Now for ₹500 <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto bg-transparent border border-[#333] text-white font-semibold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#111] hover:border-white/40 transition">
                <PlayCircle className="w-5 h-5" /> Watch How It Works
              </button>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[1,2,3,4,5].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Member" className="w-12 h-12 rounded-full border-2 border-[#050505]" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-[#B7FF2A] mb-1">
                  {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-sm font-semibold text-white">Trusted by 50,000+ Members</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#B7FF2A]/20 to-transparent blur-[100px] rounded-full"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] lg:aspect-[4/5] bg-[#111]">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" alt="Team collaborating" className="w-full h-full object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-400 font-mono mb-1">LIVE PAYOUTS</p>
                    <p className="text-2xl font-bold text-white">₹ 2.35 Cr+</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-[#B7FF2A]/20 flex items-center justify-center border border-[#B7FF2A]/30">
                    <ShieldCheck className="w-6 h-6 text-[#B7FF2A]" />
                  </div>
                </div>
                <div 
                  className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden"
                  title="15% remaining to reach the next community payout milestone"
                >
                  <div className="w-[85%] bg-[#B7FF2A] h-full rounded-full relative">
                    <div className="absolute inset-0 bg-white/30 animate-[pulse_2s_ease-in-out_infinite]"></div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-3 flex justify-between">
                  <span>Community Growth</span>
                  <span className="text-[#B7FF2A] font-bold">85% to Next Milestone</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STATS BANNER */}
        <section className="border-y border-white/5 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/5">
            <div className="px-4 text-center">
              <Users className="w-8 h-8 text-[#B7FF2A] mx-auto mb-4" />
              <p className="text-4xl font-black text-white mb-2">50.2K</p>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Active Members</p>
            </div>
            <div className="px-4 text-center">
              <Award className="w-8 h-8 text-[#B7FF2A] mx-auto mb-4" />
              <p className="text-4xl font-black text-white mb-2">₹36.5K+</p>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Avg. Earnings / Mo</p>
            </div>
            <div className="px-4 text-center">
              <Sprout className="w-8 h-8 text-[#B7FF2A] mx-auto mb-4" />
              <p className="text-4xl font-black text-white mb-2">12.6K</p>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Active Trees</p>
            </div>
            <div className="px-4 text-center">
              <ShieldCheck className="w-8 h-8 text-[#B7FF2A] mx-auto mb-4" />
              <p className="text-4xl font-black text-white mb-2">100%</p>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Secure Payouts</p>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY SECTION */}
        <section id="philosophy" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-[#B7FF2A] tracking-widest uppercase mb-4">The Canopy Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Learn. Connect. Grow. Earn.</h3>
            <p className="text-gray-400 text-lg">Our core philosophy is simple: we provide value first. Build your knowledge, expand your network, and the financial rewards will follow naturally.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: "Learn", desc: "Access daily book summaries, business strategies, and premium self-growth content designed to elevate your mindset." },
              { icon: Users, title: "Connect", desc: "Invite, connect, and collaborate. Build your Upward Tree network with our vibrant community of ambitious individuals." },
              { icon: Sprout, title: "Grow", desc: "Build your financial canopy organically as your network expands generation by generation." },
              { icon: Gift, title: "Earn", desc: "Unlock level-wise cash rewards and compete for monthly prizes as you successfully complete your tree." }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl p-8 hover:border-[#B7FF2A]/30 transition group">
                <div className="w-16 h-16 rounded-2xl bg-[#111] border border-[#222] flex items-center justify-center mb-8 group-hover:bg-[#B7FF2A]/10 group-hover:border-[#B7FF2A]/30 transition">
                  <item.icon className="w-8 h-8 text-[#B7FF2A]" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                <div className="mt-8 text-[6rem] font-black text-white/5 leading-none absolute bottom-4 right-4 pointer-events-none group-hover:text-[#B7FF2A]/5 transition">
                  0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS (Upward Tree Matrix) */}
        <section id="how-it-works" className="py-32 bg-[#0a0a0a] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
              
              <div className="flex-1">
                <h2 className="text-sm font-bold text-[#B7FF2A] tracking-widest uppercase mb-4">Matrix Mechanics</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-8">How The Upward Tree Works</h3>
                <p className="text-gray-400 text-lg mb-12">Unlike traditional structures, our Upward Tree Matrix ensures fair growth through automatic spillover and generation-to-generation progression.</p>
                
                <div className="space-y-8">
                  {[
                    { title: "Join & Activate", desc: "Register and activate your membership with a one-time monthly payment of ₹500." },
                    { title: "Qualify in 14 Days", desc: "Complete 10 direct referrals within 14 days to unlock your earning potential." },
                    { title: "Automatic Spillover", desc: "Any referrals beyond your immediate level automatically spill over to assist your network's growth." },
                    { title: "Unlock Level Rewards", desc: "As your tree grows vertically, unlock significant cash rewards at each milestone." }
                  ].map((step, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-[#111] border border-[#333] text-white font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </div>
                        {idx !== 3 && <div className="w-px h-full bg-[#333] my-2"></div>}
                      </div>
                      <div className="pb-8">
                        <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                        <p className="text-gray-400">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full max-w-md mx-auto lg:max-w-none">
                <div className="bg-[#050505] border border-[#1a1a1a] rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#B7FF2A] to-transparent"></div>
                  <h4 className="text-2xl font-bold text-white mb-8 text-center">Your Reward Journey</h4>
                  
                  <div className="space-y-6">
                    {[
                      { level: 1, members: 10, reward: "₹ 1,000", tag: "Fast Track" },
                      { level: 2, members: 100, reward: "₹ 5,000", tag: "Builder" },
                      { level: 3, members: "1,000", reward: "₹ 30,000", tag: "Leader" },
                      { level: 4, members: "10,000", reward: "₹ 2,00,000", tag: "Master" },
                    ].map((l, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-[#111] border border-[#222] hover:border-[#B7FF2A]/50 transition">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#B7FF2A]/10 flex items-center justify-center text-[#B7FF2A] font-bold">
                            L{l.level}
                          </div>
                          <div>
                            <p className="text-white font-bold">{l.members} Members</p>
                            <p className="text-xs text-gray-500">{l.tag}</p>
                          </div>
                        </div>
                        <div className="text-xl font-black text-[#B7FF2A]">
                          {l.reward}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={onStartJoin} className="w-full mt-8 border border-[#333] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#111] transition">
                    View Complete Plan <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TESTIMONIAL / TRUST */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-[#1a1a1a] rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#B7FF2A]/5 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="flex-1 relative z-10">
              <div className="mb-8 text-[#B7FF2A]">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 21L16.439 14.382H10.154L11.83 5.426H18.235L15.342 21H14.017ZM6.609 21L9.031 14.382H2.746L4.422 5.426H10.827L7.934 21H6.609Z" />
                </svg>
              </div>
              <p className="text-2xl md:text-4xl font-medium text-white leading-tight mb-8">
                "I joined for the learning, connected with amazing mentors, and today I'm earning a passive income that changed my journey."
              </p>
              <div>
                <p className="text-[#B7FF2A] font-bold text-xl">Neha Verma</p>
                <p className="text-gray-500">Top Earner & Community Leader</p>
              </div>
            </div>
            
            <div className="lg:w-[400px] shrink-0">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-[#222]">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" alt="Neha Verma" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#B7FF2A] animate-pulse"></span>
                    <span className="text-xs font-bold text-[#B7FF2A] uppercase tracking-wider">Level 3 Leader</span>
                  </div>
                  <p className="text-white text-sm">Successfully built a canopy of 1,000+ members in just 4 months.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-32 border-t border-white/5 bg-[#0a0a0a] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8 leading-tight">
              Your Tree Starts With <span className="text-[#B7FF2A]">One Decision.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Unlock lifetime access to VIP community, daily learning materials, and the Upward Tree Matrix for a one-time monthly payment of ₹500.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <div className="flex items-center gap-2 text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-[#B7FF2A]" /> Secure Payment
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-[#B7FF2A]" /> Instant Activation
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-[#B7FF2A]" /> 24/7 Support
              </div>
            </div>
            <button onClick={onStartJoin} className="bg-[#B7FF2A] text-black font-extrabold text-xl px-12 py-5 rounded-full inline-flex items-center gap-3 hover:bg-[#a3e600] transition shadow-[0_0_40px_rgba(183,255,42,0.4)] hover:scale-105 active:scale-95 duration-200">
              Join The Canopy Now <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#B7FF2A] to-[#8fe015] flex items-center justify-center">
                  <Sprout className="text-black w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-white leading-none">THE GROWTH</h1>
                  <span className="text-[10px] text-[#B7FF2A] font-mono tracking-widest block uppercase">C A N O P Y</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
                An exclusive growth community designed to help you learn, connect, grow, and earn through structured networking and premium education.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-[#B7FF2A] hover:border-[#B7FF2A]/50 transition">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-[#B7FF2A] hover:border-[#B7FF2A]/50 transition">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-[#B7FF2A] hover:border-[#B7FF2A]/50 transition">
                  <Send className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#how-it-works" className="hover:text-[#B7FF2A] transition">How it Works</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Rewards Plan</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Leaderboard</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Success Stories</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Help Center</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Terms of Service</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#B7FF2A] transition">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} The Growth Canopy. All rights reserved.
            </p>
            <button onClick={scrollToTop} className="w-10 h-10 rounded-full bg-[#111] border border-[#333] flex items-center justify-center text-gray-400 hover:text-white transition">
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
