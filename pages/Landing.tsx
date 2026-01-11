
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Dumbbell, Users, Clock, ShieldCheck, ArrowRight, 
  Instagram, Facebook, Twitter, Zap, Target, 
  Trophy, Quote, PlayCircle, Star, Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="group relative bg-slate-900 border border-slate-800 p-8 rounded-[2rem] hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2">
    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
      {icon}
    </div>
    <div className="p-4 bg-amber-500 rounded-2xl w-fit text-slate-900 mb-6 shadow-lg shadow-amber-500/20 group-hover:rotate-6 transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-tighter">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-medium">{desc}</p>
  </div>
);

const TrainerCard: React.FC<{ name: string; role: string; image: string }> = ({ name, role, image }) => (
  <div className="group relative overflow-hidden rounded-[2.5rem] bg-slate-900 aspect-[4/5]">
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
    <div className="absolute inset-0 bg-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
    <div className="absolute bottom-0 left-0 p-8 z-20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <p className="text-amber-500 font-black uppercase tracking-widest text-xs mb-1">{role}</p>
      <h4 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">{name}</h4>
      <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
        <Instagram size={20} className="text-white hover:text-amber-500 cursor-pointer" />
        <Twitter size={20} className="text-white hover:text-amber-500 cursor-pointer" />
      </div>
    </div>
    <div className="w-full h-full bg-slate-800 flex items-center justify-center">
       <Users size={64} className="text-slate-700 opacity-20 group-hover:scale-110 transition-transform duration-700" />
    </div>
  </div>
);

const PlanCard: React.FC<{ name: string; price: string; features: string[]; highlight?: boolean; period?: string }> = ({ name, price, features, highlight, period = "month" }) => (
  <div className={`relative p-10 rounded-[3rem] border-2 transition-all duration-500 flex flex-col ${highlight ? 'border-amber-500 bg-slate-900 shadow-[0_0_50px_-12px_rgba(245,158,11,0.3)] scale-105 z-10' : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'}`}>
    {highlight && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full whitespace-nowrap shadow-xl">
        Best Value
      </div>
    )}
    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">{name}</h3>
    <div className="flex items-baseline mb-8">
      <span className="text-5xl font-black text-white">₹{price}</span>
      <span className="text-slate-500 ml-2 font-bold uppercase tracking-widest text-xs">/ {period}</span>
    </div>
    <div className="space-y-5 mb-10 flex-1">
      {features.map((f, i) => (
        <div key={i} className="flex items-start text-slate-300">
          <div className={`mt-1 mr-4 shrink-0 p-0.5 rounded-full ${highlight ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-amber-500'}`}>
            <Check size={12} strokeWidth={4} />
          </div>
          <span className="text-sm font-semibold">{f}</span>
        </div>
      ))}
    </div>
    <Link 
      to="/login" 
      className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-center transition-all duration-300 ${highlight ? 'bg-amber-500 text-slate-900 hover:bg-white hover:shadow-2xl' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
    >
      Join the Pack
    </Link>
  </div>
);

export const Landing: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-900">
      {/* Navigation */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 px-6 ${scrolled ? 'py-4 bg-slate-950/90 backdrop-blur-xl border-b border-slate-900' : 'py-8'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={(e) => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-amber-500 p-2 rounded-xl group-hover:rotate-[360deg] transition-transform duration-700">
               <Dumbbell className="text-slate-900" size={24} />
            </div>
            <span className="text-3xl font-black uppercase tracking-tighter italic">IronFlow</span>
          </div>
          <div className="hidden lg:flex items-center space-x-10 text-[11px] font-black uppercase tracking-[0.2em]">
            <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="hover:text-amber-500 transition-colors">Elite Gear</a>
            <a href="#trainers" onClick={(e) => scrollToSection(e, 'trainers')} className="hover:text-amber-500 transition-colors">Commanders</a>
            <a href="#plans" onClick={(e) => scrollToSection(e, 'plans')} className="hover:text-amber-500 transition-colors">Tiers</a>
            <Link 
              to={isAuthenticated ? "/dashboard" : "/login"} 
              className="group relative px-8 py-3 bg-white text-slate-900 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center">
                {isAuthenticated ? 'Admin Panel' : 'Member Access'}
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Decor */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-amber-500/10 rounded-full blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[150px]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-left space-y-8">
              <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-slate-800 px-4 py-2 rounded-full">
                <Zap size={16} className="text-amber-500 fill-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">Revolutionizing Fitness</span>
              </div>
              <h1 className="text-6xl md:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.85] italic">
                Pain is <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 drop-shadow-2xl">
                  Temporary
                </span>
              </h1>
              <p className="text-slate-400 text-lg md:text-xl max-w-lg font-medium leading-relaxed">
                Step into the arena where elite athletes are made. We provide the steel, the science, and the sweat. You provide the heart.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                <Link to="/login" className="w-full sm:w-auto group relative px-10 py-6 bg-amber-500 text-slate-950 rounded-2xl font-black uppercase tracking-widest transition-all hover:bg-white hover:-translate-y-1 shadow-[0_20px_40px_-10px_rgba(245,158,11,0.4)]">
                  <span className="flex items-center justify-center">
                    Begin Extraction
                    <PlayCircle size={20} className="ml-3 group-hover:rotate-12 transition-transform" />
                  </span>
                </Link>
                <button 
                  onClick={(e) => scrollToSection(e, 'plans')}
                  className="w-full sm:w-auto px-10 py-6 border-2 border-slate-800 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center"
                >
                  View Tiers
                </button>
              </div>
              <div className="flex items-center space-x-8 pt-8">
                <div>
                  <p className="text-3xl font-black text-white">500+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Elite Members</p>
                </div>
                <div className="w-px h-10 bg-slate-800"></div>
                <div>
                  <p className="text-3xl font-black text-white">12+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pro Trainers</p>
                </div>
                <div className="w-px h-10 bg-slate-800"></div>
                <div>
                  <p className="text-3xl font-black text-white">10k</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">SqFt Arena</p>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block relative">
               <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-[4rem] blur-2xl opacity-20 animate-pulse"></div>
               <div className="relative aspect-square rounded-[4rem] bg-slate-900 border border-slate-800 overflow-hidden group shadow-2xl">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-40 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                     <div className="p-6 bg-slate-950/80 backdrop-blur-xl border border-slate-800 rounded-3xl">
                        <Quote className="text-amber-500 mb-4" size={32} />
                        <p className="text-xl font-bold italic text-white mb-4 leading-snug">"IronFlow isn't just a gym. It's the place where I found my absolute limit and smashed through it."</p>
                        <div className="flex items-center space-x-3">
                           <div className="w-10 h-10 rounded-full bg-amber-500"></div>
                           <div>
                              <p className="text-sm font-black uppercase tracking-tighter">Vikram Singh</p>
                              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">National Bodybuilder</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Numbers Section */}
      <section className="py-12 bg-amber-500">
        <div className="max-w-7xl mx-auto px-6 overflow-hidden">
           <div className="flex flex-wrap justify-between items-center gap-10">
              <p className="text-slate-900 text-5xl md:text-7xl font-black uppercase tracking-tighter italic opacity-90 animate-infinite-scroll">
                PUSH HARDER • BEYOND LIMITS • IRON WILL • NO EXCUSES • PUSH HARDER • BEYOND LIMITS
              </p>
           </div>
        </div>
      </section>

      {/* Features - Elite Standard */}
      <section id="features" className="py-32 px-6 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <p className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px]">The Infrastructure</p>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                Engineered for <br /><span className="text-slate-700">High Performance</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-md font-medium text-lg italic">
              Every piece of equipment, every light, every sound is calibrated to trigger your primal drive.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<Target size={32} />}
              title="Precision Gear"
              desc="Olympic-grade plates and calibrated racks. We don't do 'commercial grade'. We do elite."
            />
            <FeatureCard 
              icon={<Zap size={32} />}
              title="Hyper Bio-Metrics"
              desc="Real-time heart rate tracking and muscle activation analysis built into every workstation."
            />
            <FeatureCard 
              icon={<Trophy size={32} />}
              title="Champion Pedigree"
              desc="Train alongside national competitors and professional trainers in an environment that demands success."
            />
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-32 px-6 bg-slate-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <p className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px]">The Commanders</p>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Elite Trainers</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <TrainerCard name="Marcus" role="Head Strength Coach" image="" />
            <TrainerCard name="Elena" role="Movement Specialist" image="" />
            <TrainerCard name="David" role="Nutrition Strategist" image="" />
            <TrainerCard name="Sarah" role="Conditioning Expert" image="" />
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-32 px-6 bg-slate-950 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.05)_0%,_transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 space-y-4">
            <p className="text-amber-500 font-black uppercase tracking-[0.4em] text-[10px]">Investment in Self</p>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic">Membership Tiers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <PlanCard 
              name="Starter Monthly"
              price="1,500"
              period="month"
              features={['Full Arena Access', 'Base Performance Tracking', 'Digital Training Logs', '2 Guest Passes / Mo']}
            />
            <PlanCard 
              name="Pro Monthly"
              price="3,500"
              period="month"
              highlight
              features={['24/7 Priority Access', 'Weekly Bio-Metric Scan', 'Elite Recovery Zone', 'Custom Nutrition Protocol', '5 Guest Passes / Mo']}
            />
            <PlanCard 
              name="Elite Annual"
              price="35,000"
              period="year"
              features={['Save ₹7,000 Annually', 'Dedicated 1-on-1 Commander', 'Private Recovery Suite', 'VIP Arena Parking', 'Full Gear Concierge']}
            />
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-amber-500 to-orange-600 rounded-[4rem] p-12 md:p-24 text-center space-y-10 relative shadow-2xl shadow-amber-500/30">
           <Star className="absolute top-10 left-10 text-white/20 animate-spin-slow" size={64} />
           <h2 className="text-5xl md:text-8xl font-black text-slate-950 uppercase tracking-tighter leading-none italic">
             Are You Ready <br /> to Evolve?
           </h2>
           <p className="text-slate-900/70 text-xl font-bold max-w-2xl mx-auto leading-relaxed italic">
             Join 500+ elite members who have transformed their reality. The first step is always the heaviest. Let us help you lift it.
           </p>
           <Link to="/login" className="inline-flex items-center px-12 py-6 bg-slate-950 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-slate-950 transition-all duration-500 group">
              Claim Your Spot
              <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-950 border-t border-slate-900 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2 space-y-8">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-500 p-2 rounded-xl">
                  <Dumbbell className="text-slate-900" size={24} />
                </div>
                <span className="text-3xl font-black uppercase tracking-tighter text-white italic">IronFlow</span>
              </div>
              <p className="text-slate-500 max-w-md font-medium leading-relaxed">
                The most advanced fitness facility in the region. Dedicated to the science of strength and the art of human potential.
              </p>
              <div className="flex space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500 transition-all cursor-pointer">
                  <Instagram size={20} />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500 transition-all cursor-pointer">
                  <Facebook size={20} />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-amber-500 hover:border-amber-500 transition-all cursor-pointer">
                  <Twitter size={20} />
                </div>
              </div>
            </div>
            <div className="space-y-6">
               <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Navigation</h4>
               <ul className="space-y-4 text-slate-500 text-sm font-bold uppercase tracking-widest">
                  <li><a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="hover:text-amber-500 transition-colors cursor-pointer">The Arena</a></li>
                  <li>Our Tech</li>
                  <li><a href="#plans" onClick={(e) => scrollToSection(e, 'plans')} className="hover:text-amber-500 transition-colors cursor-pointer">Membership</a></li>
                  <li>Legal</li>
               </ul>
            </div>
            <div className="space-y-6">
               <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Location</h4>
               <div className="text-slate-500 text-sm font-bold leading-relaxed space-y-2">
                  <p>7th Floor, Sector 44</p>
                  <p>Iron City, Gurgaon 122003</p>
                  <p className="text-amber-500">+91 98765 43210</p>
                  <p>support@ironflow.fit</p>
               </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
              © 2024 IRONFLOW INDUSTRIES. ALL SYSTEMS NOMINAL.
            </p>
            <div className="flex space-x-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
               <span className="hover:text-white cursor-pointer transition-colors">Privacy Protocol</span>
               <span className="hover:text-white cursor-pointer transition-colors">Terms of Engagement</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global CSS for Animations */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          display: inline-block;
          white-space: nowrap;
          animation: infinite-scroll 40s linear infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};
