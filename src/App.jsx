import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  MessageCircle, 
  User, 
  Search, 
  Plus, 
  Star, 
  ChevronLeft, 
  DollarSign, 
  Briefcase, 
  Settings, 
  LogOut, 
  Send, 
  Bell, 
  Home,
  CheckCircle,
  Clock,
  Shield,
  Navigation,
  Heart,
  X,
  Sparkles,
  Zap,
  Handshake,
  Hammer,
  Minus,
  Maximize,
  Brain,
  Scan,
  BadgeCheck,
  Users,
  ArrowRight,
  Moon,
  Sun
} from 'lucide-react';

// --- Global Styles & Animations ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap');
    
    .font-heading { font-family: 'Poppins', sans-serif; }
    .font-body { font-family: 'Inter', sans-serif; }
    
    /* Premium Glass Textures */
    .glass-panel {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }
    .glass-panel-dark {
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .glass-bubble {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.6);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
    .glass-bubble-dark {
      background: rgba(30, 41, 59, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    /* Solid dark background for hints/toasts as requested */
    .dark-solid-bg {
      background: #0f172a; /* Slate 900 */
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 10px 40px -10px rgba(0,0,0,0.5);
    }

    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    
    .bg-noise {
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
    }

    /* Animations */
    @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-8px); } 100% { transform: translateY(0px); } }
    @keyframes slide-up { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes pop { 0% { transform: scale(0.9); opacity: 0; } 60% { transform: scale(1.05); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
    @keyframes pulse-soft { 0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); } 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); } }
    @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
    @keyframes confetti-fall { 0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }
    @keyframes float-up-fade { 0% { transform: translateY(0) scale(0.9); opacity: 0; } 15% { transform: translateY(-10px) scale(1); opacity: 1; } 80% { transform: translateY(-40px) scale(1); opacity: 1; } 100% { transform: translateY(-50px) scale(0.95); opacity: 0; } }

    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-slide-up { animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
    .animate-fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .animate-pop { animation: pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
    .animate-pulse-soft { animation: pulse-soft 2s infinite; }
    .animate-bounce-subtle { animation: bounce-subtle 2s infinite; }
    .animate-float-up { animation: float-up-fade 4s ease-out forwards; }
  `}</style>
);

// --- Constants ---
const BRAND_GRADIENT = "bg-gradient-to-br from-blue-600 to-indigo-600";
const BRAND_TEXT_GRADIENT = "bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600";
const LOGO_URL = "https://iili.io/ficLf3P.png";

// --- Mock Data ---
const NAMES = ["Simon", "Sarah", "Mike", "Jessica", "Tom", "Emma", "David", "Lucas", "Sophie", "Ryan"];
const ACTIONS = ["earned $50", "posted a job", "hired a helper", "got 5★ rating", "finished task", "earned $120"];
const AVATARS = [
  "https://i.pravatar.cc/150?u=simon", "https://i.pravatar.cc/150?u=sarah", "https://i.pravatar.cc/150?u=mike",
  "https://i.pravatar.cc/150?u=jessica", "https://i.pravatar.cc/150?u=tom", "https://i.pravatar.cc/150?u=emma",
  "https://i.pravatar.cc/150?u=david", "https://i.pravatar.cc/150?u=lucas_pro"
];

const INITIAL_HELPERS = [
  { id: 1, name: "Sarah J.", role: "Gardener", rating: 4.9, reviews: 124, distance: "0.8km", price: "$25/hr", image: "https://i.pravatar.cc/150?u=sarah", bio: "Passionate about landscape design. I bring my own eco-friendly tools!", skills: ["Mowing", "Weeding", "Planting"], jobs: 45, badge: "Top Rated", lat: 20, lng: 20, verified: true }, 
  { id: 2, name: "Mike R.", role: "Handyman", rating: 4.7, reviews: 89, distance: "1.2km", price: "$40/hr", image: "https://i.pravatar.cc/150?u=mike", bio: "I fix things others can't. Plumbing, electrical, and assembly.", skills: ["Repairs", "Assembly", "Plumbing"], jobs: 120, badge: "Fast", lat: 55, lng: 25, verified: true }, 
  { id: 3, name: "Jessica L.", role: "Dog Walker", rating: 5.0, reviews: 56, distance: "0.5km", price: "$20/hr", image: "https://i.pravatar.cc/150?u=jessica", bio: "Huge animal lover. GPS tracked walks included!", skills: ["Walking", "Sitting", "Grooming"], jobs: 30, badge: "Reliable", lat: 75, lng: 40, verified: false }, 
  { id: 4, name: "David K.", role: "Tutor", rating: 4.8, reviews: 42, distance: "2.1km", price: "$35/hr", image: "https://i.pravatar.cc/150?u=david", bio: "Math/Science tutor for K-12. Patient and experienced.", skills: ["Math", "Physics", "Chemistry"], jobs: 20, badge: "New", lat: 20, lng: 80, verified: true }, 
  { id: 5, name: "Emma W.", role: "Cleaner", rating: 4.9, reviews: 215, distance: "1.5km", price: "$30/hr", image: "https://i.pravatar.cc/150?u=emma", bio: "Spotless cleaning. I use non-toxic products.", skills: ["Deep Clean", "Organizing"], jobs: 150, badge: "Pro", lat: 80, lng: 60, verified: true }, 
  { id: 6, name: "Lucas P.", role: "Mover", rating: 4.6, reviews: 34, distance: "3.0km", price: "$50/hr", image: "https://i.pravatar.cc/150?u=lucas_pro", bio: "Strong and careful. I have a van and dolly.", skills: ["Moving", "Lifting", "Driving"], jobs: 60, badge: "Strong", lat: 50, lng: 85, verified: false }, 
];

const INITIAL_MY_JOBS = [
  { id: 301, title: "House Cleaning", budget: "$80", distance: "0km", description: "Need a deep clean for a 2 bedroom apartment.", status: "Open", owner: "You", time: "2 days ago", type: "Home", avatar: "https://i.pravatar.cc/150?u=user_real_new_2" },
  { id: 302, title: "Garage Clearout", budget: "$120", distance: "0km", description: "Help moving old boxes to a skip.", status: "In Progress", owner: "You", time: "1 week ago", type: "Moving", avatar: "https://i.pravatar.cc/150?u=user_real_new_2" }
];

const INITIAL_JOBS = [
  { id: 101, title: "Lawn Mowing Needed", budget: "$50", distance: "0.3km", description: "Front and back yard need cutting. Approx 500sqft.", status: "Open", owner: "Tom H.", time: "2h ago", type: "Garden", avatar: "https://i.pravatar.cc/150?u=tom" },
  { id: 102, title: "IKEA Sofa Assembly", budget: "$75", distance: "1.5km", description: "Just bought a new sectional. Need help putting it together.", status: "Open", owner: "Alice W.", time: "5h ago", type: "Assembly", avatar: "https://i.pravatar.cc/150?u=alice" },
  { id: 103, title: "Walk my Golden Retriever", budget: "$25", distance: "0.1km", description: "Need a 30 min walk for Buddy this afternoon.", status: "Open", owner: "Ben C.", time: "10m ago", type: "Pet", avatar: "https://i.pravatar.cc/150?u=ben" },
  { id: 104, title: "Tree Trimming", budget: "$150", distance: "4.2km", description: "Need branches trimmed from oak tree in front yard.", status: "Open", owner: "Sarah M.", time: "1d ago", type: "Garden", avatar: "https://i.pravatar.cc/150?u=sarah_m" },
  { id: 105, title: "Cat Sitting", budget: "$30/day", distance: "0.5km", description: "Feed and play with my two cats while I'm away.", status: "Open", owner: "John D.", time: "3h ago", type: "Pet", avatar: "https://i.pravatar.cc/150?u=john" },
];

const HELPER_DEMO_JOBS = [
    { id: 201, title: "Fence Painting", amount: "$120", status: "Completed", date: "Yesterday", avatar: "https://i.pravatar.cc/150?u=client1" },
    { id: 202, title: "Garage Cleaning", amount: "$80", status: "In Progress", date: "Today", avatar: "https://i.pravatar.cc/150?u=client2" }
];

const NOTIFICATIONS = [
    { id: 1, text: "Sarah J. accepted your job offer!", time: "2m ago", read: false, image: "https://i.pravatar.cc/150?u=sarah" },
    { id: 2, text: "New job alert: Dog Walking nearby", time: "1h ago", read: true, image: "https://i.pravatar.cc/150?u=neighbrs_logo" }, 
    { id: 3, text: "Your wallet balance was updated", time: "3h ago", read: true, image: "https://i.pravatar.cc/150?u=system" },
];

const INITIAL_CONVERSATIONS = [
  { id: 1, name: "Sarah J.", role: "Gardener", time: "10:30 AM", lastMsg: "Sounds good! I'll send the offer shortly.", avatar: "https://i.pravatar.cc/150?u=sarah", online: true, unread: 0 },
  { id: 2, name: "Mike R.", role: "Handyman", time: "Yesterday", lastMsg: "Do you have the tools or should I bring mine?", avatar: "https://i.pravatar.cc/150?u=mike", online: false, unread: 1 },
  { id: 3, name: "Jessica L.", role: "Dog Walker", time: "Mon", lastMsg: "Buddy was so good today! sent a photo.", avatar: "https://i.pravatar.cc/150?u=jessica", online: false, unread: 0 },
];

// --- Reusable Components ---

const Button = ({ children, onClick, variant = "primary", className = "", icon: Icon, disabled = false }) => {
  const base = "w-full py-3.5 rounded-2xl font-heading font-semibold transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed";
  const styles = {
    primary: `${BRAND_GRADIENT} text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40`,
    secondary: "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700",
    outline: `bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20`,
    ghost: "bg-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    ai: "bg-black dark:bg-slate-800 text-white border border-white/10 shadow-2xl shadow-purple-500/20"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className}`}>
      {Icon && <Icon size={20} strokeWidth={2.5} />}
      {children}
    </button>
  );
};

const Avatar = ({ src, size = "md", className = "", online = false }) => {
  const sizes = { sm: "w-8 h-8", md: "w-12 h-12", lg: "w-16 h-16", xl: "w-24 h-24" };
  return (
    <div className={`relative ${className} shrink-0`}>
      <img src={src} alt="User" className={`rounded-full object-cover shadow-sm ${sizes[size]}`} />
      {online && (
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full animate-bounce-subtle"></span>
      )}
    </div>
  );
};

const Card = ({ children, className = "", onClick, darkMode }) => (
  <div onClick={onClick} className={`${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-100 text-slate-900'} rounded-3xl shadow-sm border p-5 ${className} ${onClick ? 'cursor-pointer active:scale-[0.99] transition-transform' : ''}`}>
    {children}
  </div>
);

const Badge = ({ text, color = "blue" }) => (
  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-blue-100 text-blue-700`}>
    {text}
  </span>
);

const Toast = ({ message, type = "success" }) => (
  <div className="absolute top-24 left-0 right-0 flex justify-center z-[90] pointer-events-none">
    {/* Use dark-solid-bg to ensure readability */}
    <div className="dark-solid-bg px-6 py-3 rounded-full flex items-center gap-3 animate-pop max-w-[85%]">
      {type === "success" ? (
        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center animate-bounce"><CheckCircle size={12} className="text-white" /></div>
      ) : type === "ai" ? (
        <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center animate-spin"><Sparkles size={12} className="text-white" /></div>
      ) : (
        <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center animate-pulse"><MessageCircle size={12} className="text-white" /></div>
      )}
      <span className="font-heading font-medium text-sm truncate">{message}</span>
    </div>
  </div>
);

// Corrected DemoHint Component - Now accepts direct props instead of children object
const DemoHint = ({ side = 'right', top, title, icon, text, delay = 0 }) => (
  <div 
    className={`absolute ${side === 'left' ? 'right-[390px] text-right' : 'left-[390px] text-left'} w-56 p-4 glass-hint rounded-2xl text-white font-body text-sm shadow-2xl opacity-0 animate-fade-in-up hidden md:block z-50`}
    style={{ top: top, animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
  >
    <div className={`absolute top-1/2 ${side === 'left' ? '-right-2' : '-left-2'} -translate-y-1/2 w-0 h-0 border-y-[8px] border-y-transparent ${side === 'left' ? 'border-l-[8px] border-l-white/20' : 'border-r-[8px] border-r-white/20'}`}></div>
    <div className="font-heading font-bold mb-1 text-white/90 uppercase text-[10px] tracking-widest flex items-center gap-2 justify-end flex-row-reverse">
        {side === 'left' ? icon : null}
        {title}
        {side === 'right' ? icon : null}
    </div>
    <div className="text-white/80 leading-relaxed font-medium">{text}</div>
  </div>
);

const Confetti = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-[100]">
    {[...Array(25)].map((_, i) => (
      <div
        key={i}
        className="absolute w-2.5 h-2.5 rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          top: `-10px`,
          backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)],
          animation: `confetti-fall ${1.5 + Math.random()}s linear forwards`,
          animationDelay: `${Math.random() * 0.5}s`
        }}
      />
    ))}
  </div>
);

const FloatingActivity = ({ darkMode }) => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const addActivity = () => {
      const id = Date.now();
      const idx = Math.floor(Math.random() * NAMES.length);
      const name = NAMES[idx];
      const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
      const avatar = AVATARS[Math.min(idx, AVATARS.length - 1)];
      const left = 15 + Math.random() * 60; 
      const top = 30 + Math.random() * 40;  

      setActivities(prev => [...prev, { id, name, action, avatar, left, top }]);
      setTimeout(() => setActivities(prev => prev.filter(a => a.id !== id)), 4000);
    };

    // Reduced frequency to 8 seconds
    const interval = setInterval(addActivity, 8000); 
    setTimeout(addActivity, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {activities.map(activity => (
        <div
          key={activity.id}
          className={`absolute flex items-center gap-2 px-3 py-2 rounded-full animate-float-up ${darkMode ? 'glass-bubble-dark text-slate-200' : 'glass-bubble text-slate-700'}`}
          style={{ left: `${activity.left}%`, top: `${activity.top}%` }}
        >
          <Avatar src={activity.avatar} size="sm" />
          <div className="text-[10px] font-medium leading-tight">
            <span className="font-bold">{activity.name}</span> {activity.action}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Screen Components ---

const LoginScreen = ({ onLogin, darkMode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  useEffect(() => {
    // Typewriter simulation
    const demoEmail = "demo@neighbrs.com";
    const demoPass = "password123";
    let eIdx = 0, pIdx = 0;
    
    const typeEmail = setInterval(() => {
      if (eIdx <= demoEmail.length) {
        setEmail(demoEmail.substring(0, eIdx));
        eIdx++;
      } else {
        clearInterval(typeEmail);
        const typePass = setInterval(() => {
          if (pIdx <= demoPass.length) {
            setPassword(demoPass.substring(0, pIdx));
            pIdx++;
          } else {
            clearInterval(typePass);
          }
        }, 40);
      }
    }, 40);
    return () => clearInterval(typeEmail);
  }, []);

  return (
    <div className={`h-full flex flex-col items-center justify-center p-8 relative overflow-hidden font-body ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="absolute inset-0 z-0 bg-noise opacity-50 pointer-events-none"></div>
      
      {/* Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[100px] animate-float" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-indigo-400/20 rounded-full blur-[100px] animate-float" style={{ animationDuration: '10s', animationDelay: '1s' }}></div>
      </div>

      <div className="z-10 flex flex-col items-center w-full max-w-xs animate-fade-in-up">
        <div className="mb-8 relative animate-float">
          <img src={LOGO_URL} alt="Neighbrs" className="w-64 h-64 object-contain drop-shadow-2xl" />
        </div>
        
        <div className="text-center mb-10">
          <h1 className={`text-5xl font-extrabold mb-2 pb-2 ${BRAND_TEXT_GRADIENT} font-heading`}>Neighbrs</h1>
          <p className={`${darkMode ? 'text-slate-400' : 'text-slate-500'} font-medium text-lg`}>Your local help marketplace.</p>
        </div>

        <div className="w-full space-y-4 mb-8">
          <div className="group">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input type="email" value={email} readOnly placeholder="Email" className={`w-full pl-12 pr-4 py-4 border rounded-2xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-700'}`} />
            </div>
          </div>
          <div className="group">
            <div className="relative">
              <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input type="password" value={password} readOnly placeholder="Password" className={`w-full pl-12 pr-4 py-4 border rounded-2xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-700'}`} />
            </div>
          </div>
        </div>

        <Button onClick={onLogin} className="shadow-2xl shadow-blue-500/30 mb-6 py-4 text-lg">Log In</Button>
        <p className={`text-xs text-center leading-relaxed max-w-[200px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>By continuing, you agree to our Terms of Service.</p>
      </div>
    </div>
  );
};

const WelcomeScreen = ({ onGetStarted, darkMode }) => {
  return (
    <div className={`h-full flex flex-col items-center justify-between p-6 pt-12 pb-8 relative overflow-hidden font-body ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="absolute inset-0 z-0 bg-noise opacity-50 pointer-events-none"></div>
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-300/10 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-300/10 rounded-full blur-[80px]"></div>
      </div>

      <div className="z-10 flex flex-col items-center w-full max-w-sm text-center flex-1 justify-center">
        <div className="mb-6 relative">
           <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
           <img src={LOGO_URL} alt="Neighbrs" className="w-56 h-56 object-contain relative animate-float" />
        </div>

        <h1 className={`text-3xl font-extrabold mb-3 font-heading ${darkMode ? 'text-white' : 'text-slate-900'} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>Welcome to Neighbrs</h1>
        <p className={`text-base mb-8 font-medium leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>The easiest way to find trusted local help or earn money in your community.</p>

        <div className="w-full space-y-3 mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
           <div className={`flex items-center gap-4 p-3.5 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white'} shadow-sm`}>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><Users size={20} /></div>
              <div className="text-left"><h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>Connect</h3><p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Chat instantly with neighbours</p></div>
           </div>
           <div className={`flex items-center gap-4 p-3.5 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white'} shadow-sm`}>
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"><Hammer size={20} /></div>
              <div className="text-left"><h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>Hire or Work</h3><p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Post jobs or find gigs nearby</p></div>
           </div>
        </div>
      </div>

      <div className="w-full z-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <Button onClick={onGetStarted} className="shadow-2xl py-4 text-lg w-full">Get Started</Button>
      </div>
    </div>
  );
};

const MapView = ({ items, onItemClick, type = "helper", mapState, setMapState, darkMode }) => {
  const { offset, scale } = mapState;
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e) => { isDragging.current = true; dragStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y }; };
  const handleMouseMove = (e) => {
    if (isDragging.current) { setMapState(prev => ({ ...prev, offset: { x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y } })); }
  };
  const handleMouseUp = () => isDragging.current = false;
  const handleZoom = (direction) => {
    setMapState(prev => ({ ...prev, scale: direction === 'in' ? Math.min(prev.scale + 0.2, 4) : Math.max(prev.scale - 0.2, 0.4) }));
  };

  return (
    <div 
      className={`absolute inset-0 overflow-hidden cursor-grab active:cursor-grabbing ${darkMode ? 'bg-slate-900' : 'bg-[#eef2f6]'}`}
      onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
    >
      <div className="w-full h-full relative origin-center will-change-transform" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}>
        <div className="absolute inset-[-100%] w-[300%] h-[300%]">
             <img src="https://iili.io/fQbjhqF.png" alt="Map Background" draggable="false" className={`w-full h-full object-cover select-none pointer-events-none ${darkMode ? 'opacity-40 invert hue-rotate-180' : 'opacity-80'}`} />
        </div>
        {/* User Location */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-pulse-soft"></div>
          <div className="relative w-16 h-16 bg-white rounded-full border-[6px] border-blue-600 shadow-2xl z-10"></div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-black/80 text-white text-base px-3 py-1 rounded-full whitespace-nowrap font-bold shadow-lg">You</div>
        </div>
        {/* Pins */}
        {items.map((item, idx) => (
          <button key={item.id} onClick={(e) => { e.stopPropagation(); onItemClick(item); }} className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-20 hover:z-30 transition-all duration-300" style={{ top: `${item.lat ? item.lat : 30 + (idx * 15)}%`, left: `${item.lng ? item.lng : 20 + (idx * 30)}%` }}>
            <div className={`relative flex items-center justify-center transition-transform duration-300 group-hover:scale-110 active:scale-95`}>
              <div className={`w-24 h-24 rounded-full p-1.5 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.4)] ${darkMode ? 'bg-slate-800 ring-slate-700' : 'bg-white ring-black/10'} ring-1`}>
                <div className={`w-full h-full rounded-full overflow-hidden ${type === 'helper' ? 'border-4 border-blue-500' : 'border-4 border-emerald-500 bg-emerald-50 flex items-center justify-center'}`}>
                  {type === 'helper' ? ( <img src={item.image} alt={item.name} className="w-full h-full object-cover" /> ) : ( <Briefcase size={32} className="text-emerald-600" /> )}
                </div>
              </div>
              <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full shadow-2xl text-sm font-bold whitespace-nowrap z-30 ring-4 ${darkMode ? 'bg-blue-600 text-white ring-slate-800' : 'bg-slate-900 text-white ring-white'}`}>
                {type === 'helper' ? item.price : item.budget}
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {/* Map Controls */}
      <div className="absolute right-6 top-48 flex flex-col gap-2 z-30 pointer-events-auto">
         <button onClick={(e) => { e.stopPropagation(); handleZoom('in'); }} className={`p-3 rounded-xl shadow-lg active:scale-95 transition-all ${darkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-slate-700 hover:bg-slate-50'}`}><Plus size={20} /></button>
         <button onClick={(e) => { e.stopPropagation(); handleZoom('out'); }} className={`p-3 rounded-xl shadow-lg active:scale-95 transition-all ${darkMode ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-slate-700 hover:bg-slate-50'}`}><Minus size={20} /></button>
      </div>
    </div>
  );
};

const AIFinderOverlay = ({ onClose, onComplete }) => {
    const [step, setStep] = useState('input');
    const [query, setQuery] = useState('');
    
    const handleSearch = () => {
        setStep('scanning');
        setTimeout(() => setStep('result'), 3000);
    };

    return (
        <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-end sm:items-center justify-center animate-fade-in">
            <div className="w-full h-[90%] sm:h-auto sm:w-[90%] sm:rounded-3xl bg-[#0a0a0a] rounded-t-[30px] border border-white/10 shadow-2xl overflow-hidden relative flex flex-col">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse"></div>
                <div className="p-6 flex justify-between items-center border-b border-white/10">
                    <div className="flex items-center gap-2"><Sparkles className="text-purple-400" size={20} /><h2 className="text-white font-heading font-bold text-lg">AI Matchmaker</h2></div>
                    <button onClick={onClose}><X className="text-white/50 hover:text-white" /></button>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-center items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                    {step === 'input' && (
                        <div className="w-full max-w-sm space-y-6 relative z-10 animate-slide-up">
                            <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-purple-500/20 mb-4"><Brain className="text-white" size={40} /></div>
                            <h3 className="text-2xl font-bold text-white font-heading">What do you need help with?</h3>
                            <p className="text-white/60">I'll scan thousands of local helpers to find your perfect match.</p>
                            <div className="space-y-4 pt-4">
                                <input type="text" placeholder="e.g. Move a couch, Fix a leak..." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-purple-500 transition-colors" value={query} onChange={e => setQuery(e.target.value)} />
                                <div className="flex gap-2 justify-center">{['Cleaning', 'Gardening', 'Moving'].map(t => ( <button key={t} onClick={() => setQuery(t)} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors">{t}</button> ))}</div>
                            </div>
                            <Button onClick={handleSearch} variant="ai" className="mt-8" disabled={!query}>Find Best Match</Button>
                        </div>
                    )}
                    {step === 'scanning' && (
                        <div className="relative z-10 flex flex-col items-center gap-6">
                            <div className="relative w-32 h-32">
                                <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                                <div className="absolute inset-4 rounded-full bg-purple-500/20 blur-xl animate-pulse"></div>
                                <Scan className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/80" size={40} />
                            </div>
                            <div className="w-full max-w-xs space-y-4 mt-4">
                                {['Analyzing Request', 'Scanning Local Helpers', 'Verifying Ratings', 'Finalizing Match'].map((text, i) => (
                                    <div key={i} className="flex items-center gap-3 text-white/80 animate-fade-in" style={{ animationDelay: `${i * 0.5}s` }}>
                                         <div className="w-4 h-4 rounded-full bg-purple-500 animate-pulse"></div>
                                         <span className="text-sm font-medium">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {step === 'result' && (
                        <div className="w-full max-w-sm relative z-10 animate-pop">
                            <div className="flex items-center gap-2 justify-center mb-6 text-green-400"><CheckCircle size={20} /><span className="font-bold tracking-wide uppercase text-xs">Best Match Found</span></div>
                            <div className="bg-white rounded-3xl p-1 overflow-hidden">
                                <div className="bg-slate-50 p-6 rounded-[20px] text-left">
                                    <div className="flex gap-4 mb-4">
                                        <div className="relative">
                                            <img src="https://i.pravatar.cc/150?u=lucas_pro" className="w-16 h-16 rounded-full object-cover" />
                                            <div className="absolute -bottom-2 -right-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">98% Match</div>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 font-heading">Lucas P.</h3>
                                            <p className="text-slate-500 font-medium">Top Rated Mover</p>
                                            <div className="flex items-center gap-1 text-amber-500 mt-1"><Star size={14} fill="currentColor" /><span className="text-slate-900 font-bold text-sm">4.9</span></div>
                                        </div>
                                    </div>
                                    <div className="space-y-3 mb-6">
                                        <div className="flex justify-between text-sm"><span className="text-slate-500">Hourly Rate</span><span className="font-bold text-slate-900">$50/hr</span></div>
                                        <div className="flex justify-between text-sm"><span className="text-slate-500">Distance</span><span className="font-bold text-emerald-600">0.8km away</span></div>
                                        <div className="p-3 bg-purple-50 text-purple-800 text-xs rounded-xl font-medium leading-relaxed">"Lucas has the highest completion rate for moving jobs in your area this week."</div>
                                    </div>
                                    <Button onClick={() => { onComplete(); onClose(); }} className="w-full">View Profile</Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Main App Component ---

export default function NeighbrsApp() {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('login'); 
  const [userRole, setUserRole] = useState("neighbour"); 
  const [activeTab, setActiveTab] = useState("home");
  const [showNotifications, setShowNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mapState, setMapState] = useState({ offset: { x: 0, y: 0 }, scale: 0.5 }); // Zoomed OUT start
  
  const [balance, setBalance] = useState(124.50);
  const [helpers] = useState(INITIAL_HELPERS);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [myJobs, setMyJobs] = useState(INITIAL_MY_JOBS); // Pre-fill with demo data
  const [activeContracts, setActiveContracts] = useState([]);
  const [helperDemoJobs] = useState(HELPER_DEMO_JOBS);
  const [toast, setToast] = useState(null);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [savedHelpers, setSavedHelpers] = useState([1]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedHelper, setSelectedHelper] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showPostJob, setShowPostJob] = useState(false);
  const [chatUser, setChatUser] = useState(null);
  const [messages, setMessages] = useState([
    { id: 1, sender: "them", text: "Hi! I saw you posted a job for lawn mowing.", time: "10:30 AM" },
    { id: 2, sender: "me", text: "Yes! Are you available today?", time: "10:32 AM" },
  ]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAIFlow, setShowAIFlow] = useState(false);
  const filteredJobs = activeFilter === 'All' ? jobs : jobs.filter(j => j.type === activeFilter);

  useEffect(() => { setTimeout(() => setLoading(false), 1800); }, []);
  useEffect(() => { if (toast) { const timer = setTimeout(() => setToast(null), 3000); return () => clearTimeout(timer); } }, [toast]);
  useEffect(() => { if (showConfetti) { const timer = setTimeout(() => setShowConfetti(false), 3000); return () => clearTimeout(timer); } }, [showConfetti]);

  useEffect(() => {
    if (activeTab === 'chat' && !chatUser) {
        const timer = setTimeout(() => {
            setConversations(prev => { const newConvs = [...prev]; newConvs[1].typing = true; return newConvs; });
            setTimeout(() => {
                setConversations(prev => { const newConvs = [...prev]; newConvs[1].typing = false; newConvs[1].lastMsg = "I can be there in 20 mins!"; newConvs[1].time = "Just now"; newConvs[1].unread += 1; const updated = newConvs.splice(1, 1)[0]; newConvs.unshift(updated); return newConvs; });
                showToast("New Message from Mike R.", "info");
            }, 2500);
        }, 1000);
        return () => clearTimeout(timer);
    }
  }, [activeTab, chatUser]);

  const showToast = (msg, type="success") => { setToast({ message: msg, type }); };
  const handleRecenterMap = () => { setMapState({ offset: { x: 0, y: 0 }, scale: 0.5 }); showToast("Locating...", "info"); };
  const handleSendMessage = (text) => { const newMsg = { id: Date.now(), sender: "me", text, time: "Now" }; setMessages([...messages, newMsg]); setTimeout(() => { setMessages(prev => [...prev, { id: Date.now() + 1, sender: "them", text: "Sounds good! I'm on my way.", time: "Now" }]); }, 1500); };

  const handlePostJob = (jobData) => {
    const newJob = { id: Date.now(), ...jobData, status: "Open", owner: "You", time: "Just now", distance: "0km" };
    setMyJobs([newJob, ...myJobs]); setShowPostJob(false); setShowConfetti(true); showToast("Job Posted Successfully!");
  };

  const handleHireHelper = (helper) => {
    const contract = { id: Date.now(), title: `Hired ${helper.name}`, subtitle: helper.role, amount: helper.price, status: "In Progress", date: "Today", avatar: helper.image };
    setActiveContracts([contract, ...activeContracts]); setSelectedHelper(null); setChatUser(helper); setActiveTab('chat'); setShowConfetti(true); showToast(`Hired ${helper.name}!`);
  };

  const handlePlaceBid = (job) => { showToast("Bid Placed Successfully!"); setShowConfetti(true); setSelectedJob(null); };
  
  const toggleSaveHelper = (id) => { if(savedHelpers.includes(id)) { setSavedHelpers(prev => prev.filter(h => h !== id)); showToast("Removed from Saved"); } else { setSavedHelpers(prev => [...prev, id]); showToast("Saved Helper!"); } };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white font-heading">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-4 border-slate-100"></div>
          <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <img src={LOGO_URL} className="w-8 h-8 opacity-50 object-contain" />
          </div>
        </div>
        <h2 className={`mt-6 text-xl font-bold ${BRAND_TEXT_GRADIENT} animate-pulse`}>Neighbrs</h2>
      </div>
    );
  }

  const renderHeader = (title, subtitle, rightAction) => (
    <div className={`absolute top-0 left-0 right-0 pt-14 pb-4 px-6 z-40 shadow-sm rounded-b-3xl ${darkMode ? 'glass-panel-dark' : 'glass-panel'}`}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-2xl font-bold font-heading tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>{title}</h1>
          {subtitle && <p className={`text-xs font-medium font-body mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</p>}
        </div>
        <div className="flex gap-3 relative">
          {rightAction}
          {!rightAction && (
             <>
                <button onClick={() => setShowNotifications(!showNotifications)} className={`p-2.5 border rounded-full shadow-sm relative active:scale-95 transition-transform ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-white border-slate-100 text-slate-600'}`}>
                  <Bell size={20} className={showNotifications ? 'animate-bounce' : ''} />
                  <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white animate-pulse"></span>
                </button>
                {showNotifications && (
                  <div className={`absolute top-full right-0 mt-2 w-80 rounded-2xl shadow-2xl border p-2 animate-pop origin-top-right z-50 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                    <div className="flex justify-between items-center px-3 py-2"><h3 className="text-xs font-bold text-slate-400 uppercase">Notifications</h3><button className="text-xs text-blue-500 font-bold">Mark all read</button></div>
                    <div className="space-y-1">
                      {NOTIFICATIONS.map(n => (
                        <div key={n.id} className={`p-3 rounded-xl flex gap-3 items-start ${n.read ? (darkMode ? 'bg-transparent' : 'bg-white') : (darkMode ? 'bg-blue-900/20' : 'bg-blue-50/50')}`}>
                           <div className="relative"><Avatar src={n.image} size="sm" />{!n.read && <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>}</div>
                           <div className="flex-1"><p className={`text-xs font-medium leading-relaxed line-clamp-2 ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{n.text}</p><p className="text-[10px] text-slate-400 mt-1">{n.time}</p></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
             </>
          )}
        </div>
      </div>
    </div>
  );

  const MyJobsList = ({ list, emptyMsg }) => (
    <div className="space-y-4 pb-32">
      {list.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-10">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${darkMode ? 'bg-slate-800 text-slate-600' : 'bg-slate-100 text-slate-300'}`}><Briefcase size={32} /></div>
          <h3 className={`font-heading font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-800'}`}>No Jobs Yet</h3>
          <p className={`text-sm mt-2 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{emptyMsg}</p>
        </div>
      ) : (
        list.map(job => (
          <Card key={job.id} className="flex items-center gap-4" darkMode={darkMode}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 ${job.avatar ? '' : 'bg-blue-100 text-blue-600'}`}>
              {job.avatar ? <img src={job.avatar} className="w-full h-full object-cover" /> : <Briefcase size={20} />}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`font-heading font-bold truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>{job.title}</h4>
              <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{job.status} • {job.date || job.time}</p>
            </div>
            {job.amount && <span className={`font-heading font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{job.amount}</span>}
          </Card>
        ))
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4 font-body antialiased selection:bg-blue-500 selection:text-white">
      <GlobalStyles />
      <div className="relative w-[375px] h-[812px] bg-black rounded-[55px] shadow-2xl border-[8px] border-slate-800 ring-1 ring-white/10 overflow-visible">
        {showConfetti && <Confetti />}
        
        {/* HINTS - passed as props to avoid object-as-child error */}
        {view === 'login' && <DemoHint side="right" top="50%" title="Easy Onboarding" icon={<User size={14} />} text="Tap 'Log In' to jump straight into the demo 🚀" delay={1000} />}
        {view === 'app' && activeTab === 'home' && userRole === 'neighbour' && !selectedHelper && (
            <>
                <DemoHint side="left" top="15%" title="Smart Matching" icon={<Sparkles size={14} />} text="Try our AI Matchmaker to instantly find the best helper." delay={500} />
                <DemoHint side="right" top="30%" title="Live Activity" icon={<MapPin size={14} />} text="Real-time updates bubble up on the map to show community action." delay={1500} />
            </>
        )}
        {view === 'app' && activeTab === 'profile' && <DemoHint side="right" top="40%" title="Dark Mode" icon={<Moon size={14} />} text="Toggle between Light and Dark themes." delay={500} />}

        {/* Physical Buttons */}
        <div className="absolute top-28 -left-[10px] w-[3px] h-7 bg-slate-700 rounded-l-md shadow-sm"></div>
        <div className="absolute top-40 -left-[10px] w-[3px] h-12 bg-slate-700 rounded-l-md shadow-sm"></div>
        <div className="absolute top-56 -left-[10px] w-[3px] h-12 bg-slate-700 rounded-l-md shadow-sm"></div>
        <div className="absolute top-44 -right-[10px] w-[3px] h-20 bg-slate-700 rounded-r-md shadow-sm"></div>

        <div className="w-full h-full bg-white rounded-[46px] overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-[44px] z-50 flex justify-between items-end px-7 pb-2 text-slate-900 font-medium select-none pointer-events-none">
               <span className={`text-[13px] tracking-wide font-heading font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>9:41</span>
               <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full flex items-center justify-center gap-3 px-3 z-50"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div><div className="w-10 h-1 rounded-full bg-neutral-800"></div></div>
               <div className="flex gap-1.5 items-center"><div className={`h-2.5 w-2.5 rounded-full opacity-20 ${darkMode ? 'bg-white' : 'bg-slate-900'}`}></div><div className={`h-3 w-5 border-2 rounded-[4px] relative ${darkMode ? 'border-white/30' : 'border-slate-900/30'}`}><div className={`absolute inset-0.5 rounded-[1px] ${darkMode ? 'bg-white' : 'bg-slate-900'}`}></div></div></div>
            </div>

            <div className={`w-full h-full relative flex flex-col transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
              
              {toast && <Toast message={toast.message} type={toast.type} />}
              {showAIFlow && <AIFinderOverlay onClose={() => setShowAIFlow(false)} onComplete={() => { setSelectedHelper(helpers[5]); showToast("AI Match Found!", "ai"); }} />}

              {view === 'login' ? (
                <LoginScreen onLogin={() => setView('welcome')} darkMode={darkMode} />
              ) : view === 'welcome' ? (
                <WelcomeScreen onGetStarted={() => setView('app')} darkMode={darkMode} />
              ) : (
                <>
                  {activeTab === 'home' && (
                    <div className="h-full relative flex-1">
                      {userRole === 'neighbour' ? (
                        <>
                          <div className="absolute top-0 left-0 right-0 z-40 pointer-events-none"><div className="pointer-events-auto">{renderHeader("Explore", "Find trusted help nearby")}</div></div>
                          <div className="absolute inset-0 pt-0 pb-20">
                            <MapView items={helpers} onItemClick={setSelectedHelper} type="helper" mapState={mapState} setMapState={setMapState} darkMode={darkMode} />
                            <FloatingActivity darkMode={darkMode} />
                            <div className="absolute bottom-32 left-6 right-6 flex gap-3 z-30 pointer-events-none">
                              <Button onClick={() => setShowPostJob(true)} icon={Plus} className="shadow-2xl shadow-blue-600/40 pointer-events-auto rounded-full w-auto px-6 flex-1">Post Request</Button>
                              <button onClick={handleRecenterMap} className={`p-4 rounded-full shadow-xl active:scale-95 transition-transform pointer-events-auto border-2 ${darkMode ? 'bg-slate-800 text-blue-400 border-slate-700' : 'bg-white text-blue-600 border-blue-50 hover:bg-blue-50'}`}><Navigation size={24} fill="currentColor" className="opacity-20" /><Navigation size={24} className="absolute top-4 left-4" /></button>
                            </div>
                            <div className="absolute top-40 left-0 right-0 flex justify-center z-30 pointer-events-auto"><div className="animate-float"><button onClick={() => setShowAIFlow(true)} className={`flex items-center gap-2 px-5 py-2.5 backdrop-blur-md rounded-full border shadow-2xl hover:scale-105 transition-transform animate-bounce-subtle ${darkMode ? 'bg-slate-800/90 text-white border-slate-700' : 'bg-black/90 text-white border-white/20'}`}><Sparkles size={16} className="text-purple-400" /><span className="font-bold text-sm">Find helper with AI</span></button></div></div>
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex flex-col pt-32 pb-24 px-6 overflow-y-auto no-scrollbar">
                          {renderHeader("Job Feed", "Opportunities near you")}
                          <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar py-1 shrink-0 z-30">{['All', 'Garden', 'Pet', 'Assembly'].map((f, i) => ( <button key={f} onClick={() => setActiveFilter(f)} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${activeFilter === f ? 'bg-blue-600 text-white' : (darkMode ? 'bg-slate-800 text-slate-300 border border-slate-700' : 'bg-white text-slate-600 border border-slate-200')}`}>{f}</button> ))}</div>
                          <div className="space-y-4 pb-10">{filteredJobs.length === 0 ? (<div className="text-center py-10 text-slate-400"><p>No jobs found.</p></div>) : filteredJobs.map(job => ( <Card key={job.id} onClick={() => setSelectedJob(job)} darkMode={darkMode}> <div className="flex justify-between items-start mb-3"><Badge text={job.type} color="blue" /><span className="font-heading font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg">{job.budget}</span></div><h3 className={`text-lg font-heading font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{job.title}</h3><div className={`flex items-center gap-3 text-xs mb-4 font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}><span className="flex items-center gap-1"><MapPin size={12} /> {job.distance}</span><span className="flex items-center gap-1"><Clock size={12} /> {job.time}</span></div><div className={`flex items-center justify-between pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-50'}`}><div className="flex items-center gap-2"><img src={job.avatar} alt={job.owner} className="w-6 h-6 rounded-full object-cover" /><span className={`text-xs font-bold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{job.owner}</span></div><span className="text-xs font-bold text-blue-500">View Details &rarr;</span></div></Card>))}</div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'jobs' && (
                    <div className="h-full pt-32 px-6 overflow-y-auto">
                       {renderHeader(userRole === 'neighbour' ? "My Requests" : "My Work", userRole === 'neighbour' ? "Jobs you've posted" : "Active & Past Contracts")}
                       <div className="mt-4">{userRole === 'neighbour' ? (<MyJobsList list={[...myJobs, ...activeContracts]} emptyMsg="You haven't posted any jobs yet." />) : (<MyJobsList list={[...activeContracts, ...helperDemoJobs]} emptyMsg="You haven't accepted any jobs yet." />)}</div>
                    </div>
                  )}

                  {activeTab === 'chat' && (
                    <div className={`h-full flex flex-col ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                      {chatUser ? (
                        <>
                           <div className={`absolute top-0 left-0 right-0 pt-14 pb-4 px-4 z-30 flex items-center gap-3 shadow-sm rounded-b-3xl ${darkMode ? 'glass-panel-dark' : 'glass-panel'}`}><button onClick={() => setChatUser(null)} className={`p-2 rounded-full ${darkMode ? 'hover:bg-slate-800 text-white' : 'hover:bg-slate-100 text-slate-900'}`}><ChevronLeft /></button><Avatar src={chatUser.image} size="sm" online /><div><h3 className={`font-heading font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{chatUser.name}</h3><p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Active Now</p></div><div className="ml-auto flex gap-2"><button className={`p-2 ${darkMode ? 'text-slate-400 hover:text-blue-400' : 'text-slate-400 hover:text-blue-600'}`}><Settings size={20} /></button></div></div>
                           <div className={`flex-1 overflow-y-auto p-4 space-y-4 pt-32 pb-32 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}><div className="text-center text-xs font-bold text-slate-400 my-4 uppercase tracking-widest">Today</div>{messages.map(msg => (<div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'} animate-fade-in`}><div className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.sender === 'me' ? `${BRAND_GRADIENT} text-white rounded-br-none` : (darkMode ? 'bg-slate-800 text-slate-200 border border-slate-700' : 'bg-white text-slate-700 border border-slate-100') + ' rounded-bl-none'}`}>{msg.text}</div></div>))}</div>
                           <div className={`absolute bottom-[100px] left-0 right-0 p-4 border-t z-60 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-100'} backdrop-blur-md`}><form onSubmit={(e) => { e.preventDefault(); const input = e.target.elements.msg; if(input.value.trim()) { handleSendMessage(input.value); input.value = ""; }}} className="flex gap-2"><button type="button" onClick={() => setShowPayment(true)} className={`p-3 rounded-full transition-colors active:scale-95 ${darkMode ? 'text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20' : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'}`}><DollarSign size={24}/></button><input name="msg" type="text" placeholder="Message..." className={`flex-1 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${darkMode ? 'bg-slate-800 text-white placeholder:text-slate-500' : 'bg-slate-100 text-slate-900'}`} /><button type="submit" className={`p-3 rounded-full ${BRAND_GRADIENT} text-white shadow-lg shadow-blue-500/30 active:scale-95 transition-transform`}><Send size={20} /></button></form></div>
                           {showPayment && (<div className="absolute inset-0 bg-black/60 z-[100] flex items-end animate-fade-in" onClick={() => setShowPayment(false)}><div className={`w-full rounded-t-[30px] p-6 animate-slide-up ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`} onClick={e => e.stopPropagation()}><div className="w-12 h-1 bg-slate-500/30 rounded-full mx-auto mb-6"></div><h3 className="text-xl font-bold text-center mb-6">Send Payment</h3><div className="text-center mb-8"><span className="text-4xl font-bold font-heading">$50.00</span></div><Button onClick={() => { setShowPayment(false); handleSendMessage("Payment of $50.00 sent! ✅"); showToast("Payment Sent Successfully!"); setShowConfetti(true); }} className="shadow-xl">Confirm Payment</Button></div></div>)}
                        </>
                      ) : (
                        <div className="flex flex-col h-full pt-28">
                          {renderHeader("Messages", "Your conversations")}
                          <div className="flex-1 overflow-y-auto p-4 space-y-2 pb-24">{conversations.map(conv => (<div key={conv.id} onClick={() => setChatUser({name: conv.name, role: conv.role, image: conv.avatar})} className={`p-4 rounded-3xl flex gap-4 items-center border transition-colors cursor-pointer shadow-sm hover:shadow-md ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-100 hover:bg-slate-50'}`}><Avatar src={conv.avatar} online={conv.online} /><div className="flex-1 min-w-0"><div className="flex justify-between items-baseline mb-1"><h3 className={`font-heading font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{conv.name}</h3><span className="text-xs text-slate-400 font-medium">{conv.time}</span></div>{conv.typing ? (<div className="text-blue-500 text-xs font-bold animate-pulse">Typing...</div>) : (<p className={`text-sm truncate font-medium ${conv.unread > 0 ? (darkMode ? 'text-white' : 'text-slate-900 font-bold') : 'text-slate-500'}`}>{conv.lastMsg}</p>)}</div>{conv.unread > 0 && (<div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-bounce">{conv.unread}</div>)}</div>))}</div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'profile' && (
                    <div className="h-full pt-32 pb-24 overflow-y-auto">
                       {renderHeader("Profile", "Manage account")}
                       <div className="px-6 flex flex-col items-center mb-8"><div className="relative mb-4 group cursor-pointer"><div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity"></div><img src="https://i.pravatar.cc/150?u=user_real_new_2" className={`w-24 h-24 rounded-full object-cover border-4 shadow-lg relative z-10 ${darkMode ? 'border-slate-800' : 'border-white'}`} /><div className={`absolute bottom-0 right-0 z-20 text-white p-2 rounded-full border-4 ${darkMode ? 'bg-slate-700 border-slate-800' : 'bg-slate-900 border-white'}`}><Star size={12} fill="currentColor" /></div></div><h2 className={`text-2xl font-heading font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Alex Johnson</h2><p className="text-slate-500 text-sm font-medium">San Francisco, CA</p></div>
                       <div className="px-6 mb-6"><div className={`p-4 rounded-3xl border flex items-center justify-between ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}><div className="flex items-center gap-3"><div className={`p-2 rounded-xl ${darkMode ? 'bg-slate-700 text-yellow-400' : 'bg-blue-50 text-blue-600'}`}>{darkMode ? <Moon size={20} /> : <Sun size={20} />}</div><div><p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{darkMode ? 'Dark Mode' : 'Light Mode'}</p><p className="text-xs text-slate-500">Adjust app appearance</p></div></div><button onClick={() => setDarkMode(!darkMode)} className={`w-12 h-7 rounded-full p-1 transition-colors ${darkMode ? 'bg-blue-600' : 'bg-slate-200'}`}><div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`}></div></button></div></div>
                       <div className="px-6 mb-6"><div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}><h3 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-4">Switch Mode</h3><div className="grid grid-cols-1 gap-3"><button onClick={() => setUserRole('neighbour')} className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${userRole === 'neighbour' ? 'border-blue-500 bg-blue-500/10' : (darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-slate-100 hover:bg-slate-50')}`}><div className="flex items-center gap-3"><div className={`p-2 rounded-xl ${userRole === 'neighbour' ? 'bg-blue-500 text-white' : (darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-500')}`}><User size={20}/></div><div className="text-left"><p className={`font-bold ${userRole === 'neighbour' ? (darkMode ? 'text-blue-400' : 'text-blue-900') : (darkMode ? 'text-white' : 'text-slate-900')}`}>Neighbour</p><p className="text-xs text-slate-500">I want to hire help</p></div></div>{userRole === 'neighbour' && <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm animate-pop"></div>}</button><button onClick={() => setUserRole('helper')} className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${userRole === 'helper' ? 'border-indigo-500 bg-indigo-500/10' : (darkMode ? 'border-slate-700 hover:bg-slate-700' : 'border-slate-100 hover:bg-slate-50')}`}><div className="flex items-center gap-3"><div className={`p-2 rounded-xl ${userRole === 'helper' ? 'bg-indigo-500 text-white' : (darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-500')}`}><Briefcase size={20}/></div><div className="text-left"><p className={`font-bold ${userRole === 'helper' ? (darkMode ? 'text-indigo-400' : 'text-indigo-900') : (darkMode ? 'text-white' : 'text-slate-900')}`}>Helper</p><p className="text-xs text-slate-500">I want to find work</p></div></div>{userRole === 'helper' && <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-sm animate-pop"></div>}</button></div></div></div>
                       <div className="px-6 mb-8"><div className={`p-6 rounded-3xl ${BRAND_GRADIENT} text-white shadow-2xl shadow-blue-600/30 relative overflow-hidden group`}><div className="absolute top-0 right-0 p-8 opacity-10 transform rotate-12 group-hover:rotate-0 transition-transform duration-500"><DollarSign size={100} /></div><p className="text-blue-100 font-medium mb-1 text-xs uppercase tracking-wider">Total Balance</p><h2 className="text-4xl font-heading font-bold mb-6">${balance.toFixed(2)}</h2><div className="flex gap-3 relative z-10"><button onClick={() => { setBalance(b => b + 50); showToast("Funds Added!", "money"); }} className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-md py-3 rounded-xl text-sm font-bold transition-colors border border-white/10 flex items-center justify-center gap-2"><Plus size={16} /> Add Funds</button><button onClick={() => setBalance(0)} className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md py-3 rounded-xl text-sm font-bold transition-colors border border-white/5">Withdraw</button></div></div></div>
                       <div className="px-6 space-y-3 pb-8">
                          {[{ icon: User, label: "Edit Profile" }, { icon: Shield, label: "Privacy & Security" }, { icon: Heart, label: "Saved Helpers" }].map((item, i) => ( <button key={i} className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-colors group ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-white border-slate-100 text-slate-700 hover:bg-slate-50'}`}><div className={`p-2.5 rounded-xl transition-colors ${darkMode ? 'bg-slate-700 text-slate-400 group-hover:text-blue-400' : 'bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'}`}><item.icon size={20} /></div><span className="font-heading font-semibold flex-1 text-left">{item.label}</span><ChevronLeft size={16} className="rotate-180 text-slate-300" /></button> ))}
                          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center gap-4 p-4 mt-6 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl font-semibold hover:bg-red-500/20 transition-colors"><LogOut size={20} /><span>Log Out</span></button>
                       </div>
                    </div>
                  )}

                  <div className={`absolute bottom-0 left-0 right-0 backdrop-blur-xl border-t px-6 py-4 pb-8 flex justify-between items-center z-50 rounded-t-[30px] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200/50'}`}>
                    {[{ id: 'home', icon: Home, label: 'Explore' }, { id: 'jobs', icon: Briefcase, label: userRole === 'neighbour' ? 'My Jobs' : 'Work' }, { id: 'chat', icon: MessageCircle, label: 'Chat' }, { id: 'profile', icon: User, label: 'Profile' }].map((item) => ( <button key={item.id} onClick={() => { setActiveTab(item.id); setSelectedHelper(null); setChatUser(null); }} className={`flex flex-col items-center gap-1.5 transition-all w-16 group ${activeTab === item.id ? 'text-blue-500' : 'text-slate-400 hover:text-slate-500'}`}><div className={`p-1.5 rounded-xl transition-all ${activeTab === item.id ? (darkMode ? 'bg-blue-500/20' : 'bg-blue-50') : 'bg-transparent'}`}><item.icon size={24} strokeWidth={activeTab === item.id ? 2.5 : 2} /></div><span className="text-[10px] font-bold font-heading tracking-wide">{item.label}</span></button> ))}
                  </div>

                  {selectedHelper && (
                    <div className="absolute inset-0 z-40 bg-black/50 backdrop-blur-sm flex items-end" onClick={() => setSelectedHelper(null)}>
                       <div className={`w-full rounded-t-[40px] p-8 pb-10 animate-slide-up shadow-2xl relative ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`} onClick={e => e.stopPropagation()}>
                         <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-500/30 rounded-full"></div>
                         
                         {/* Removed Heart Button from here */}
                         
                         <div className="flex gap-5 mb-6"><Avatar src={selectedHelper.image} size="xl" /><div className="flex-1"><div className="flex justify-between items-start"><div className="flex items-center gap-2"><h3 className="text-2xl font-heading font-bold">{selectedHelper.name}</h3>{selectedHelper.verified && <BadgeCheck size={20} className="text-blue-500" fill="currentColor" color="white" />}</div><Badge text={selectedHelper.badge} /></div><p className="text-slate-500 font-medium text-lg">{selectedHelper.role}</p><div className="flex items-center gap-1 text-amber-400 mt-2 bg-amber-500/10 inline-flex px-2 py-1 rounded-lg"><Star size={14} fill="currentColor" /><span className={`font-bold text-xs ${darkMode ? 'text-white' : 'text-slate-900'}`}>{selectedHelper.rating}</span><span className="text-slate-400 text-xs ml-1">({selectedHelper.reviews})</span></div></div></div>
                         <div className={`flex justify-between items-center p-4 rounded-2xl border mb-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}><div className={`text-center flex-1 border-r ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}><div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Rate</div><div className="text-lg font-heading font-bold">{selectedHelper.price}</div></div><div className={`text-center flex-1 border-r ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}><div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Distance</div><div className="text-lg font-heading font-bold">{selectedHelper.distance}</div></div><div className="text-center flex-1"><div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Jobs</div><div className="text-lg font-heading font-bold">{selectedHelper.jobs}+</div></div></div>
                         <div className="space-y-4 mb-8"><h4 className="font-heading font-bold">About</h4><p className="text-slate-500 leading-relaxed text-sm">{selectedHelper.bio}</p><div className="flex flex-wrap gap-2">{selectedHelper.skills.map(s => ( <span key={s} className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>{s}</span> ))}</div></div>
                         <div className="flex gap-4"><Button variant="secondary" onClick={() => { setChatUser(selectedHelper); setActiveTab('chat'); setSelectedHelper(null); }} className="flex-1">Message</Button><Button onClick={() => handleHireHelper(selectedHelper)} className="flex-[2] shadow-xl shadow-blue-500/20">Hire Now</Button></div>
                       </div>
                    </div>
                  )}

                  {selectedJob && (
                     <div className="absolute inset-0 z-50 flex flex-col animate-slide-up bg-white dark:bg-slate-900">
                        <div className={`p-6 pt-14 border-b flex items-center justify-between sticky top-0 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}><button onClick={() => setSelectedJob(null)} className={`p-2 rounded-full border ${darkMode ? 'hover:bg-slate-800 border-slate-700 text-white' : 'hover:bg-slate-50 border-slate-100 text-slate-900'}`}><X /></button><h2 className={`font-heading font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>Job Details</h2><button className="p-2 text-slate-400"><ShareIcon size={20}/></button></div>
                        <div className="p-6 flex-1 overflow-y-auto pb-24 text-slate-900 dark:text-white"><div className="w-16 h-16 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6 overflow-hidden">{selectedJob.avatar ? <img src={selectedJob.avatar} className="w-full h-full object-cover" /> : <Briefcase size={32} />}</div><h1 className="text-3xl font-heading font-extrabold mb-2 leading-tight">{selectedJob.title}</h1><div className="flex items-center gap-2 mb-6"><Badge text="Open for Bids" color="green" /><span className="text-sm text-slate-500 font-medium">{selectedJob.time}</span></div><div className={`p-6 rounded-3xl border mb-8 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}><div className="flex justify-between items-center mb-4"><span className="text-sm font-bold text-slate-500">Fixed Budget</span><span className="text-3xl font-heading font-bold text-emerald-500">{selectedJob.budget}</span></div><div className={`h-px w-full mb-4 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}></div><p className="text-slate-500 leading-relaxed font-medium">{selectedJob.description}</p></div><div className="space-y-4"><h3 className="font-heading font-bold">Location</h3><div className={`flex items-center gap-4 p-4 border rounded-2xl shadow-sm ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}><div className="w-10 h-10 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center"><MapPin size={20} /></div><div><p className="font-bold">1.2 km away</p><p className="text-xs text-slate-500">Maple Street, Springfield</p></div></div></div></div>
                        <div className={`p-6 border-t backdrop-blur-xl absolute bottom-0 left-0 right-0 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-100'}`}><Button onClick={() => handlePlaceBid(selectedJob)} className="shadow-2xl shadow-blue-500/30">Place Bid ({selectedJob.budget})</Button></div>
                     </div>
                  )}

                  {showPostJob && (
                    <div className="absolute inset-0 z-50 flex flex-col animate-slide-up bg-white dark:bg-slate-900">
                      <div className={`p-6 pt-12 border-b flex items-center justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}><button onClick={() => setShowPostJob(false)} className="text-slate-500 font-bold font-heading text-sm hover:text-slate-800 dark:hover:text-white">Cancel</button><h2 className={`font-heading font-bold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>New Request</h2><button className="text-blue-500 font-bold font-heading text-sm">Drafts</button></div>
                      <form onSubmit={(e) => { e.preventDefault(); const formData = new FormData(e.target); handlePostJob({ title: formData.get('title'), description: formData.get('description'), budget: `$${formData.get('budget')}` }); }} className="flex-1 p-6 space-y-6 overflow-y-auto"><div className="space-y-3"><label className={`text-sm font-bold uppercase tracking-wide ${darkMode ? 'text-slate-300' : 'text-slate-900'}`}>What do you need?</label><input name="title" required type="text" placeholder="e.g. Lawn Mowing" className={`w-full p-4 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 transition-all font-heading font-bold text-lg ${darkMode ? 'bg-slate-800 text-white placeholder:text-slate-600' : 'bg-slate-50 placeholder:text-slate-300'}`} /></div><div className="space-y-3"><label className={`text-sm font-bold uppercase tracking-wide ${darkMode ? 'text-slate-300' : 'text-slate-900'}`}>Details</label><textarea name="description" required rows={4} placeholder="Describe the task..." className={`w-full p-4 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium ${darkMode ? 'bg-slate-800 text-white placeholder:text-slate-600' : 'bg-slate-50 placeholder:text-slate-300'}`} /></div><div className="grid grid-cols-2 gap-4"><div className="space-y-3"><label className={`text-sm font-bold uppercase tracking-wide ${darkMode ? 'text-slate-300' : 'text-slate-900'}`}>Budget ($)</label><input name="budget" type="number" placeholder="50" className={`w-full p-4 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-heading font-bold ${darkMode ? 'bg-slate-800 text-white' : 'bg-slate-50'}`} /></div><div className="space-y-3"><label className={`text-sm font-bold uppercase tracking-wide ${darkMode ? 'text-slate-300' : 'text-slate-900'}`}>When?</label><select className={`w-full p-4 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 h-[58px] font-bold ${darkMode ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-600'}`}><option>ASAP</option><option>This Week</option></select></div></div><div className={`p-4 rounded-2xl flex gap-4 items-center border ${darkMode ? 'bg-blue-900/20 border-blue-900/40' : 'bg-blue-50 border-blue-100'}`}><div className="w-10 h-10 bg-blue-500/20 text-blue-500 rounded-full flex items-center justify-center shrink-0"><MapPin size={20} /></div><div><p className={`font-bold text-sm ${darkMode ? 'text-blue-300' : 'text-blue-900'}`}>Current Location</p><p className={`text-xs font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Using GPS</p></div></div><Button type="submit" className="mt-8 shadow-2xl shadow-blue-500/30">Post Job</Button></form>
                    </div>
                  )}
                </>
              )}
              
              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[130px] h-1.5 bg-slate-900/20 rounded-full z-[60]"></div>
            </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for icon missing in lucide import
const ShareIcon = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
);