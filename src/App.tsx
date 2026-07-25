import React, { useState, useEffect, useRef } from 'react';
import { 
  Video, 
  Film, 
  Music, 
  Sparkles, 
  Captions, 
  Zap, 
  ZoomIn, 
  Palette, 
  Check, 
  ArrowRight, 
  Star, 
  Heart, 
  MessageSquare, 
  Send, 
  Mail, 
  Phone, 
  ExternalLink, 
  Upload, 
  Trash2, 
  Play, 
  Pause, 
  Smartphone, 
  Volume2, 
  Share2,
  Bookmark,
  Award,
  Users,
  Layers,
  ChevronRight,
  ClipboardCheck,
  CheckCircle2,
  Target,
  TrendingUp,
  FolderOpen,
  ArrowUpRight
} from 'lucide-react';

// Interfaces for our interactive mockup feed
interface VideoEditDemo {
  id: number;
  title: string;
  category: string;
  views: string;
  likes: number;
  commentsCount: number;
  tags: string[];
  description: string;
  accentColor: string;
  captions: { time: number; text: string; highlightWords?: string[] }[];
  visualElements: {
    backgroundClass: string;
    elements: { type: 'text' | 'box' | 'sticker' | 'chart'; content: string; top: string; left: string; animationDelay: string }[];
  };
}

export default function App() {
  // Navigation active states
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Portrait Photo Management (Custom Upload + Local Storage)
  const [portraitImg, setPortraitImg] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load custom portrait if it exists in local storage
  useEffect(() => {
    const savedPortrait = localStorage.getItem('jcm_portfolio_portrait');
    if (savedPortrait) {
      setPortraitImg(savedPortrait);
    }
  }, []);

  // Save/Upload Photo handlers
  const handlePortraitUpload = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          const base64Str = e.target.result as string;
          setPortraitImg(base64Str);
          localStorage.setItem('jcm_portfolio_portrait', base64Str);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePortraitUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handlePortraitUpload(e.target.files[0]);
    }
  };

  const removePortrait = () => {
    setPortraitImg(null);
    localStorage.removeItem('jcm_portfolio_portrait');
  };

  // Track window scroll for navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Basic spy scroll
      const sections = ['home', 'about', 'services', 'portfolio', 'experience', 'testimonials', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom copy-to-clipboard functionality
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // --- Interactive TikTok/Shorts Feed Emulator State ---
  const videoDemos: VideoEditDemo[] = [
    {
      id: 1,
      title: "AI UGC Ad & Product Hook",
      category: "TikTok Video Editing",
      views: "1.2M",
      likes: 124500,
      commentsCount: 845,
      tags: ["#AIUGC", "#TechHook", "#AdSecrets"],
      description: "Fast-paced product showcase with high-impact, kinetic titles and dynamic camera zooms.",
      accentColor: "from-yellow-400 to-amber-500",
      captions: [
        { time: 0, text: "STOP SCROLLING!" },
        { time: 1.5, text: "This is the LATEST AI device..." },
        { time: 3, text: "and it changes EVERYTHING!" },
        { time: 4.8, text: "Watch this neat transition!" },
        { time: 6.5, text: "Comment 'AI' to get the link!" }
      ],
      visualElements: {
        backgroundClass: "bg-gradient-to-tr from-zinc-950 via-[#121214] to-zinc-900",
        elements: [
          { type: 'box', content: '⚡️ 98% RETENTION RATE', top: '15%', left: '10%', animationDelay: '0s' },
          { type: 'sticker', content: '🔥 NEW REVEAL', top: '25%', left: '55%', animationDelay: '0.4s' },
          { type: 'text', content: '✨ SOUND EFFECT: WOOSH', top: '72%', left: '20%', animationDelay: '1.2s' }
        ]
      }
    },
    {
      id: 2,
      title: "High-Retention Finance Talk",
      category: "YouTube Shorts Editing",
      views: "850K",
      likes: 91200,
      commentsCount: 612,
      tags: ["#FinanceTok", "#PacingSecrets", "#RichHabits"],
      description: "Talking-head style with zoom cuts, overlay graphs, and premium animated emoji callouts.",
      accentColor: "from-green-400 to-emerald-500",
      captions: [
        { time: 0, text: "HOW MILLIONAIRES AVOID TAXES..." },
        { time: 1.8, text: "legally using this ONE loophole." },
        { time: 3.5, text: "Look at this real estate trick!" },
        { time: 5.2, text: "Most people miss step three..." },
        { time: 7.0, text: "Save this video for later!" }
      ],
      visualElements: {
        backgroundClass: "bg-gradient-to-tr from-[#0a0f0d] via-[#111c16] to-[#080d0b]",
        elements: [
          { type: 'chart', content: '📈 TAX LOOPHOLE ACTIVE', top: '18%', left: '15%', animationDelay: '0s' },
          { type: 'box', content: '💡 SECRET TIP #1', top: '28%', left: '50%', animationDelay: '0.6s' },
          { type: 'text', content: '💎 +$42,000 SAVED', top: '74%', left: '25%', animationDelay: '1s' }
        ]
      }
    },
    {
      id: 3,
      title: "Cinematic Travel & Beat Sync",
      category: "Instagram Reels Editing",
      views: "2.4M",
      likes: 318000,
      commentsCount: 1940,
      tags: ["#CinematicReels", "#DaVinciColor", "#TravelLife"],
      description: "Flawless whip-pan transitions and precise color grading matched perfectly to a bass-heavy track.",
      accentColor: "from-blue-400 to-indigo-500",
      captions: [
        { time: 0, text: "TOKYO AT 3:00 AM..." },
        { time: 1.6, text: "feels like a cyber-punk dream." },
        { time: 3.2, text: "Synced color grade transition..." },
        { time: 5.0, text: "and the beat drops NOW!" },
        { time: 6.8, text: "Would you explore here?" }
      ],
      visualElements: {
        backgroundClass: "bg-gradient-to-tr from-[#060c18] via-[#0d1b2a] to-[#040810]",
        elements: [
          { type: 'box', content: '🎨 LUT: CYBERPUNK GOLD', top: '15%', left: '8%', animationDelay: '0s' },
          { type: 'text', content: '🎹 BEAT SYNC 100%', top: '25%', left: '60%', animationDelay: '0.5s' },
          { type: 'sticker', content: '🗼 JAPAN NIGHTS', top: '68%', left: '15%', animationDelay: '1.5s' }
        ]
      }
    },
    {
      id: 4,
      title: "Niche E-Commerce UGC Ad",
      category: "AI Video Generation & Editing",
      views: "1.6M",
      likes: 185000,
      commentsCount: 1040,
      tags: ["#UGCAd", "#TikTokAds", "#EcomSales"],
      description: "Highly interactive script editing with dynamic visual zooms, meme reaction overlays, and high CTR focus.",
      accentColor: "from-rose-400 to-pink-500",
      captions: [
        { time: 0, text: "THIS IS YOUR SIGN TO BUY IT!" },
        { time: 1.8, text: "I tried this viral skincare wand..." },
        { time: 3.4, text: "My skin cleared in JUST 4 days!" },
        { time: 5.1, text: "Seriously, look at the glow!" },
        { time: 6.9, text: "Get 50% off - Link in Bio!" }
      ],
      visualElements: {
        backgroundClass: "bg-gradient-to-tr from-[#1a080c] via-[#0c0406] to-[#240c11]",
        elements: [
          { type: 'box', content: '💖 4.9★ CUSTOMER REVIEW', top: '16%', left: '12%', animationDelay: '0s' },
          { type: 'sticker', content: '✨ 50% OFF TODAY', top: '26%', left: '52%', animationDelay: '0.7s' },
          { type: 'text', content: '🎵 MUSIC: TRENDING SPED UP', top: '75%', left: '18%', animationDelay: '1.1s' }
        ]
      }
    }
  ];

  const [currentVideoIdx, setCurrentVideoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoTime, setVideoTime] = useState(0);
  const [isLiked, setIsLiked] = useState<Record<number, boolean>>({});
  const [likeIncrements, setLikeIncrements] = useState<Record<number, number>>({});
  const [showComments, setShowComments] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; left: number; delay: number }[]>([]);

  // Custom Live Video Link State
  const [customVideoUrls, setCustomVideoUrls] = useState<Record<number, string>>({});
  const [googleDriveLink, setGoogleDriveLink] = useState<string>('https://drive.google.com/drive/folders/17sghzenLHdsYgXab_2bYPD3wWubjsAwO?usp=drive_link');
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  useEffect(() => {
    // 1. Read from URL query params first so clients can see linked videos immediately
    const params = new URLSearchParams(window.location.search);
    const queryUrls: Record<number, string> = {};
    let hasQueryParams = false;

    const decodeParamValue = (val: string): string => {
      if (!val) return '';
      try {
        if (val.includes('%')) {
          try {
            const first = decodeURIComponent(val);
            if (first.includes('%')) {
              return decodeURIComponent(first);
            }
            return first;
          } catch {
            return decodeURIComponent(val);
          }
        }
        return val;
      } catch {
        return val;
      }
    };

    [1, 2, 3, 4].forEach(id => {
      const val = params.get(`v${id}`);
      if (val) {
        queryUrls[id] = decodeParamValue(val);
        hasQueryParams = true;
      }
    });

    const qDrive = params.get('gd');
    if (qDrive) {
      const decodedDrive = decodeParamValue(qDrive);
      setGoogleDriveLink(decodedDrive);
      localStorage.setItem('jcm_portfolio_google_drive', decodedDrive);
    } else {
      const savedDrive = localStorage.getItem('jcm_portfolio_google_drive');
      if (savedDrive && !savedDrive.includes('1tSFcMJ3bTzYfecIY9J1vVotEZ8gKkp') && savedDrive !== 'https://drive.google.com') {
        setGoogleDriveLink(savedDrive);
      } else {
        const newDefault = 'https://drive.google.com/drive/folders/17sghzenLHdsYgXab_2bYPD3wWubjsAwO?usp=drive_link';
        setGoogleDriveLink(newDefault);
        localStorage.setItem('jcm_portfolio_google_drive', newDefault);
      }
    }

    if (hasQueryParams) {
      setCustomVideoUrls(queryUrls);
      // Also save to localStorage so the owner retains them for edit
      localStorage.setItem('jcm_portfolio_custom_videos', JSON.stringify(queryUrls));
    } else {
      // 2. Fallback to localStorage if no URL params
      const savedUrls = localStorage.getItem('jcm_portfolio_custom_videos');
      if (savedUrls) {
        try {
          setCustomVideoUrls(JSON.parse(savedUrls));
        } catch (e) {
          console.error("Error loading custom video links:", e);
        }
      }
    }
  }, []);

  const saveCustomVideoUrl = (id: number, url: string) => {
    const updated = { ...customVideoUrls, [id]: url };
    setCustomVideoUrls(updated);
    localStorage.setItem('jcm_portfolio_custom_videos', JSON.stringify(updated));
  };

  const removeCustomVideoUrl = (id: number) => {
    const updated = { ...customVideoUrls };
    delete updated[id];
    setCustomVideoUrls(updated);
    localStorage.setItem('jcm_portfolio_custom_videos', JSON.stringify(updated));
  };

  const saveGoogleDriveLink = (url: string) => {
    setGoogleDriveLink(url);
    localStorage.setItem('jcm_portfolio_google_drive', url);
  };

  const getValidDriveUrl = (url: string) => {
    if (!url) return 'https://drive.google.com';
    const trimmed = url.trim();
    if (!trimmed) return 'https://drive.google.com';
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    return `https://${trimmed}`;
  };

  const getShareableLink = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    Object.entries(customVideoUrls).forEach(([id, url]) => {
      const videoUrl = url as string;
      if (videoUrl) {
        params.set(`v${id}`, videoUrl);
      }
    });
    if (googleDriveLink) {
      params.set('gd', googleDriveLink);
    }
    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  const handleCopyShareLink = () => {
    const link = getShareableLink();
    navigator.clipboard.writeText(link);
    setCopiedShareLink(true);
    setTimeout(() => setCopiedShareLink(false), 3000);
  };

  const getEmbeddableVideo = (url: string) => {
    if (!url) return null;
    
    // YouTube Shorts / Standard YouTube URL format
    const ytMatch = url.match(/(?:shorts\/|v=|be\/|embed\/)([\w-]{11})/i);
    if (ytMatch && ytMatch[1]) {
      const id = ytMatch[1];
      return {
        type: 'youtube',
        url: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=1&modestbranding=1`
      };
    }

    // TikTok video format
    const ttMatch = url.match(/video\/(\d+)/i);
    if (ttMatch && ttMatch[1]) {
      return {
        type: 'tiktok',
        url: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`
      };
    }

    // Direct MP4 / other video links
    return {
      type: 'direct',
      url: url
    };
  };

  const activeVideo = videoDemos[currentVideoIdx];

  // Video playback simulation timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setVideoTime((prev) => {
          if (prev >= 8) {
            return 0; // loop
          }
          return Number((prev + 0.1).toFixed(1));
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentVideoIdx]);

  // Reset time on video change
  useEffect(() => {
    setVideoTime(0);
    setIsPlaying(true);
  }, [currentVideoIdx]);

  // Find active caption
  const currentCaption = activeVideo.captions.reduce((acc, cap) => {
    if (videoTime >= cap.time) {
      return cap;
    }
    return acc;
  }, activeVideo.captions[0]);

  // Like action helper
  const handleLikeClick = (id: number) => {
    const wasLiked = isLiked[id];
    setIsLiked(prev => ({ ...prev, [id]: !wasLiked }));
    setLikeIncrements(prev => ({ ...prev, [id]: (prev[id] || 0) + (wasLiked ? -1 : 1) }));

    if (!wasLiked) {
      // Spawn some cute floating hearts inside the mockup phone
      const newHearts = Array.from({ length: 5 }).map((_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 60 + 20, // 20% to 80% left
        delay: Math.random() * 0.4
      }));
      setFloatingHearts(prev => [...prev, ...newHearts]);
      setTimeout(() => {
        setFloatingHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
      }, 1200);
    }
  };

  // --- Contact Form State ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'TikTok/Shorts Editing',
    budget: '$500 - $1,000',
    details: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'TikTok/Shorts Editing',
      budget: '$500 - $1,000',
      details: ''
    });
    setFormSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* GLOWING AMBIENCE BACKGROUND */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-yellow-500/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-yellow-500/5 rounded-full blur-[140px]"></div>
        <div className="absolute top-[40%] right-[25%] w-[300px] h-[300px] bg-yellow-600/5 rounded-full blur-[110px]"></div>
      </div>

      {/* HEADER NAVIGATION */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#030303]/90 backdrop-blur-md border-b border-zinc-900/60 py-3 shadow-lg' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center font-bebas text-black text-2xl font-black tracking-tight group-hover:bg-white transition-colors duration-300">
              JC
            </div>
            <div className="flex flex-col">
              <span className="font-bebas text-2xl leading-none tracking-wide text-white group-hover:text-yellow-400 transition-colors duration-300">
                JCM.<span className="text-yellow-400">MEDIA</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase leading-none mt-1">
                3 YRS VIDEO PROD
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { id: 'home', label: 'HOME' },
              { id: 'about', label: 'ABOUT' },
              { id: 'services', label: 'SERVICES' },
              { id: 'portfolio', label: 'PORTFOLIO' },
              { id: 'experience', label: 'EXPERIENCE' },
              { id: 'testimonials', label: 'TESTIMONIALS' },
              { id: 'contact', label: 'CONTACT' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`font-bebas tracking-wider text-sm transition-all duration-200 relative py-1 hover:text-yellow-400 ${
                  activeSection === link.id ? 'text-yellow-400' : 'text-zinc-400'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-yellow-400 rounded-full"></span>
                )}
              </a>
            ))}
          </nav>

          {/* Nav Right CTA */}
          <div className="flex items-center gap-4">
            <a 
              href="#contact" 
              className="hidden sm:inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-sm font-bebas tracking-wider text-white px-5 py-2.5 rounded-lg hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 hover:shadow-[0_0_15px_rgba(234,179,8,0.1)]"
            >
              WORK WITH ME <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Micro Mobile Menu Trigger (just links directly to sections or scrollable) */}
            <div className="lg:hidden flex items-center gap-2">
              <a href="#portfolio" className="bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-bebas tracking-wider px-3.5 py-2 rounded-md font-bold">
                VIEW EDITS
              </a>
            </div>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              {/* Badge */}
              <div className="inline-flex">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-bebas text-xs tracking-wider">
                  <Sparkles size={12} className="animate-pulse" />
                  AI UGC • SHORT-FORM VIDEO EDITING • UPWORK SPECIALIST
                </span>
              </div>

              {/* Huge Bold Title */}
              <div className="flex flex-col leading-none">
                <span className="text-zinc-400 font-bebas text-2xl md:text-3xl tracking-wide uppercase">
                  HEY, I'M
                </span>
                <h1 className="font-bebas text-[3.8rem] sm:text-7xl md:text-8xl lg:text-[6.8rem] xl:text-[8rem] text-white font-black uppercase tracking-tight leading-none">
                  JOHN CHRIS <br />
                  <span className="text-yellow-400 glow-yellow">MAGBANUA</span>
                </h1>
              </div>

              {/* Taglines */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-zinc-400 text-xs sm:text-sm font-mono tracking-wider border-y border-zinc-950 py-3">
                <span className="flex items-center gap-1.5"><Video size={14} className="text-yellow-400" /> VIDEO EDITOR</span>
                <span className="text-zinc-600">•</span>
                <span className="flex items-center gap-1.5"><Sparkles size={14} className="text-yellow-400" /> AI CONTENT CREATOR</span>
                <span className="text-zinc-600">•</span>
                <span className="flex items-center gap-1.5"><Palette size={14} className="text-yellow-400" /> COLOR GRADER</span>
              </div>

              {/* Pitch */}
              <p className="text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed font-sans font-light">
                I help content creators, marketing agencies, and brands turn raw footage into high-retention, viral-ready TikToks, Reels, and YouTube Shorts. I specialize in the exact visual style, hooks, pacing, and color grading that capture viewer retention instantly on Upwork and social media.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#portfolio" 
                  className="inline-flex items-center justify-center gap-2.5 bg-yellow-400 hover:bg-yellow-500 text-black font-bebas text-lg tracking-wider font-extrabold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_20px_rgba(234,179,8,0.3)] group"
                >
                  <Play size={18} fill="currentColor" /> VIEW PORTFOLIO
                </a>
                <a 
                  href="#contact" 
                  className="inline-flex items-center justify-center gap-2.5 bg-zinc-900 border border-zinc-800 text-white font-bebas text-lg tracking-wider px-8 py-4 rounded-xl hover:bg-zinc-850 hover:border-zinc-700 transition-all duration-300"
                >
                  WORK WITH ME
                </a>
              </div>

              {/* Quick statistics badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
                {[
                  { val: "3+ Years", label: "EXP IN PRODUCTION" },
                  { val: "50+", label: "HAPPY CLIENTS" },
                  { val: "300+", label: "COMPLETED EDITS" },
                  { val: "100M+", label: "VIEWS GENERATED" }
                ].map((stat, i) => (
                  <div key={i} className="bg-[#0b0b0c] border border-zinc-900/80 p-3.5 rounded-xl flex flex-col">
                    <span className="text-yellow-400 font-bebas text-2xl leading-none font-bold">{stat.val}</span>
                    <span className="text-[10px] font-mono text-zinc-500 tracking-wider mt-1">{stat.label}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Premium Portrait Frame + Image Upload Persistence */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[400px] aspect-[3/4] rounded-3xl overflow-hidden bg-[#0c0c0e] border border-zinc-800/80 p-3 shadow-2xl group flex flex-col justify-between">
                
                {/* Overlay Highlights */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none z-10"></div>
                <div className="absolute top-6 right-6 z-20">
                  <span className="bg-black/80 backdrop-blur-sm border border-yellow-400/30 text-yellow-400 text-[10px] font-mono tracking-widest px-3 py-1 rounded-full uppercase">
                    ONLINE PORTFOLIO
                  </span>
                </div>

                {/* Inner Image Slot */}
                <div 
                  className={`relative w-full h-full rounded-2xl overflow-hidden flex flex-col items-center justify-center transition-all duration-300 ${
                    dragActive ? 'bg-yellow-400/10 border-2 border-dashed border-yellow-400' : 'bg-zinc-950 border border-zinc-900'
                  }`}
                  onDragEnter={onDrag}
                  onDragOver={onDrag}
                  onDragLeave={onDrag}
                  onDrop={onDrop}
                >
                  {portraitImg ? (
                    // Display uploaded portrait image
                    <div className="relative w-full h-full group/img">
                      <img 
                        src={portraitImg} 
                        alt="John Chris Magbanua Portrait" 
                        className="w-full h-full object-cover"
                      />
                      {/* Delete Overlay */}
                      <button 
                        onClick={removePortrait}
                        className="absolute bottom-4 right-4 z-30 bg-black/80 hover:bg-red-600/90 hover:text-white p-2.5 rounded-full text-zinc-400 border border-zinc-800 transition-all shadow-lg cursor-pointer"
                        title="Remove photo and reset to default illustration"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ) : (
                    // Default high-end placeholder illustration mimicking a video editor
                    <div className="p-8 flex flex-col items-center text-center justify-center h-full w-full relative">
                      
                      {/* Stylized camera lens vector simulation with pure CSS/SVG */}
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400/10 to-transparent border border-zinc-800 flex items-center justify-center relative mb-6">
                        <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center relative overflow-hidden">
                          {/* Shutter Blades lines */}
                          <div className="absolute w-full h-[1px] bg-zinc-800 rotate-45"></div>
                          <div className="absolute w-full h-[1px] bg-zinc-800 -rotate-45"></div>
                          <div className="w-8 h-8 rounded-full bg-black border border-yellow-400/40 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse"></div>
                          </div>
                        </div>
                        {/* Lens flare */}
                        <div className="absolute top-2 right-2 w-3 h-3 bg-white/20 rounded-full blur-sm"></div>
                      </div>

                      <span className="font-bebas text-2xl text-white tracking-wide">
                        JOHN CHRIS MAGBANUA
                      </span>
                      <p className="text-[11px] font-mono text-zinc-500 mt-1 max-w-[240px]">
                        Video Editor & Production Specialist
                      </p>

                      {/* Photo Dropzone Prompt */}
                      <div className="mt-8 border border-zinc-900 bg-zinc-950 p-4 rounded-xl w-full max-w-[280px]">
                        <p className="text-xs text-zinc-400 font-sans font-light">
                          Drag & drop your portrait photo here, or
                        </p>
                        <button 
                          onClick={() => fileInputRef.current?.click()}
                          className="mt-2.5 inline-flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-bebas tracking-wider px-3.5 py-1.5 rounded-md font-bold transition-all cursor-pointer"
                        >
                          <Upload size={12} /> SELECT PORTRAIT
                        </button>
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileInput} 
                          accept="image/*" 
                          className="hidden" 
                        />
                      </div>
                      
                      <p className="text-[9px] font-mono text-zinc-600 mt-4">
                        Supports local persistence in browser storage.
                      </p>
                    </div>
                  )}

                  {/* Little bottom pill on top of image */}
                  {portraitImg && (
                    <div className="absolute bottom-4 left-4 z-20 bg-[#0c0c0e]/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-zinc-800 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                        ACTIVE LOOK
                      </span>
                    </div>
                  )}

                </div>

              </div>

              {/* Instructions below the avatar */}
              <p className="text-center text-[11px] font-mono text-zinc-500 mt-3 max-w-[340px]">
                💡 <span className="text-yellow-400/80 font-bold">Try it!</span> Drag and drop your second photo directly onto the slot above to customize the portfolio live.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-20 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Big Bold Typography (Reference Style) */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
                ABOUT ME ———
              </span>
              <h2 className="font-bebas text-5xl sm:text-7xl lg:text-[5.5rem] text-white leading-none font-black uppercase tracking-tight">
                THE CREATOR <br />
                BEHIND <br />
                THE <span className="text-yellow-400">EDITS</span>
              </h2>

              <div className="pt-4 flex items-center gap-4">
                <div className="w-16 h-[2px] bg-yellow-400"></div>
                <span className="font-bebas tracking-widest text-zinc-500 text-sm">3 YEARS CRAFTING RETENTION</span>
              </div>
            </div>

            {/* Right Column: Detailed Narrative */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              <p className="text-zinc-300 text-lg font-light leading-relaxed font-sans">
                I am <span className="text-white font-bold">John Chris Magbanua</span>, a dedicated video editor and producer with over <span className="text-yellow-400 font-bold">3 years of professional experience</span> in video production. My entire workflow is built around creating highly engaging, conversion-optimized short-form edits that capture and retain attention instantly on platforms like TikTok, YouTube, and Instagram.
              </p>

              <p className="text-zinc-400 text-base leading-relaxed">
                Whether you're selling digital products, building a personal brand, or launching ad campaigns on Upwork, the first 3 seconds are everything. I specialize in crafting those high-impact "hooks", editing with meticulous pacing, mixing clean sound effects, and choosing color grades that give your content an instantly premium, professional feel.
              </p>

              <div className="bg-[#080809] border border-zinc-900 p-6 rounded-2xl">
                <p className="text-yellow-400 font-mono text-xs font-bold uppercase tracking-widest mb-4">
                  My Core Philosophy & Guarantee:
                </p>
                <p className="text-white text-base font-semibold italic">
                  "Deliver clean, high-retention, and high-impact visual narratives that turn passive viewers into active buyers, followers, and brand loyalists."
                </p>
              </div>

              {/* Bullet List of Value Offerings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {[
                  "3 Years of Real Production Experience",
                  "Expertise in High-Retention Algorithms",
                  "Advanced Audio Design & Beat-Syncing",
                  "Clean, Modern Minimalist Design Style",
                  "Seamless Zooms, Transitions & Pacing",
                  "Professional LUT Color Grading Colorist"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-md bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400 shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-zinc-300 text-sm font-sans font-light">{item}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SERVICES (WHAT I DO) SECTION */}
      <section id="services" className="py-20 bg-zinc-950/40 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
              WHAT I DO ———
            </span>
            <h2 className="font-bebas text-5xl sm:text-7xl text-white font-black uppercase tracking-tight leading-none">
              CONTENT BUILT <span className="text-yellow-400">FOR RESULTS</span>
            </h2>
            <p className="text-zinc-500 font-mono text-xs tracking-wider max-w-xl">
              These are the services I provide for my clients on Upwork, tailored to drive maximum audience engagement and conversion.
            </p>
            <div className="w-20 h-[3px] bg-yellow-400 mt-2"></div>
          </div>

          {/* Services Grid (8 Services requested in prompt) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Service 1: YouTube Shorts editing */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-6 group-hover:bg-red-500/20 transition-colors">
                  <Film size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  YouTube Shorts editing
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Fast paced cuts, retention tricks, and viral flow specifically calibrated for the YouTube algorithm to drive organic subscribers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>RETAIN VALUE</span>
                <span className="text-yellow-400 font-bold">✅ SHORTS</span>
              </div>
            </div>

            {/* Service 2: TikTok video editing */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <Smartphone size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  TikTok video editing
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Hook-first structures built around trending audio cues, native captions, and energetic delivery to capture TikTok's For You page.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>ENGAGE IMMEDIATELY</span>
                <span className="text-yellow-400 font-bold">✅ TIKTOK</span>
              </div>
            </div>

            {/* Service 3: Instagram Reels editing */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500 mb-6 group-hover:bg-pink-500/20 transition-colors">
                  <Video size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  Instagram Reels editing
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Clean, aesthetic, high-quality, and shareable reels styled to fit your brand identity and attract premium visual exposure.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>AESTHETIC FOCUS</span>
                <span className="text-yellow-400 font-bold">✅ REELS</span>
              </div>
            </div>

            {/* Service 4: AI video generation & editing */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-500/20 transition-colors">
                  <Sparkles size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  AI video generation & editing
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Using cutting-edge generative AI assets, customized voiceovers, and modern B-roll synthesis to craft visually arresting stories.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>TECH DRIVEN</span>
                <span className="text-yellow-400 font-bold">✅ AI GENERATIVE</span>
              </div>
            </div>

            {/* Service 5: Captions/Subtitles */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mb-6 group-hover:bg-yellow-500/20 transition-colors">
                  <Captions size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  Captions/Subtitles
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Highly readable, modern animated text with custom word coloring, shadows, and graphic-popping styles matching top-tier creators.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>HIGH ENGAGEMENT</span>
                <span className="text-yellow-400 font-bold">✅ POPPING STYLES</span>
              </div>
            </div>

            {/* Service 6: Sound effects & bg music */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:bg-emerald-500/20 transition-colors">
                  <Music size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  Sound FX & BG Music
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Layered sound design with precise whooshes, keyboard clicks, risers, and curated background loops that keep the auditory pace pumping.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>SOUND SCAPE</span>
                <span className="text-yellow-400 font-bold">✅ SFX MIX</span>
              </div>
            </div>

            {/* Service 7: Zooms, transitions, & pacing */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-6 group-hover:bg-amber-500/20 transition-colors">
                  <ZoomIn size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  Zooms, Transitions & Pacing
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Eliminating dead air completely. Adding subtle dynamic camera zooms and whip-pan style transitions to force continuous visual focus.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>ZERO BORING MOMENTS</span>
                <span className="text-yellow-400 font-bold">✅ ACTIVE PACE</span>
              </div>
            </div>

            {/* Service 8: Color grading & professional look */}
            <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:border-yellow-400/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(234,179,8,0.05)]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500/20 transition-colors">
                  <Palette size={22} />
                </div>
                <h3 className="font-bebas text-2xl text-white tracking-wide uppercase">
                  Cinematic Color Grading
                </h3>
                <p className="text-zinc-400 text-xs font-sans font-light mt-3 leading-relaxed">
                  Transforming flat raw camera files into rich, vibrant colors using custom lookup tables (LUTs) that guarantee a professional look.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#121215] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>PREMIUM COLOR</span>
                <span className="text-yellow-400 font-bold">✅ GRADE LOOK</span>
              </div>
            </div>

          </div>

          {/* Upwork Pitch Banner */}
          <div className="mt-16 bg-[#09090b] border border-zinc-900 p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-[10px] font-mono tracking-wider px-3 py-1 rounded-full uppercase">
                Upwork Professional Pitch
              </span>
              <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide leading-tight">
                Looking for a Reliable Video Editor for Upwork Projects?
              </h3>
              <p className="text-zinc-400 text-sm font-sans font-light leading-relaxed max-w-2xl">
                Lahat ng aking video edits ay dinisenyo upang makuha ang pinakamataas na <span className="text-white font-semibold">viewer retention</span> at magmukhang propesyonal. Handa akong magtrabaho sa fixed contract, hourly retainer, o test milestones sa inyong Upwork jobs.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <a 
                href="#contact" 
                className="bg-yellow-400 hover:bg-yellow-500 text-black text-base font-bebas font-extrabold tracking-wider px-8 py-4 rounded-xl shadow-[0_4px_15px_rgba(234,179,8,0.2)] transition-all hover:scale-[1.02]"
              >
                DISCUSS A PROJECT
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* PORTFOLIO (INTERACTIVE FEED EMULATOR) SECTION */}
      <section id="portfolio" className="py-20 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          
          {/* Header designed after user screenshot */}
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-yellow-400"></div>
              <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
                PORTFOLIO
              </span>
              <div className="w-8 h-[1px] bg-yellow-400"></div>
            </div>
            
            <h2 className="font-bebas text-6xl sm:text-7xl md:text-8xl text-white font-black uppercase tracking-tight leading-none">
              UGC CONTENT <br />
              <span className="text-yellow-400 glow-yellow">EDITING</span>
            </h2>
            
            <p className="text-zinc-400 text-sm md:text-base font-sans font-light max-w-2xl leading-relaxed">
              Authentic, high-retention UGC content built for TikTok, Reels, and social media that connects, engages, and converts.
            </p>

            {/* UGC 4-Feature Grid Cards directly from user screenshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl pt-8 text-left">
              {[
                {
                  icon: <Target className="text-yellow-400" size={18} />,
                  title: "STRONG HOOKS",
                  desc: "Attention-grabbing openings that stop the scroll cold."
                },
                {
                  icon: <Captions className="text-yellow-400" size={18} />,
                  title: "ENGAGING CAPTIONS",
                  desc: "Text overlays that keep viewers watching until the end."
                },
                {
                  icon: <Zap className="text-yellow-400" size={18} />,
                  title: "SMOOTH PACING",
                  desc: "Fast cuts, seamless transitions, and story-driven edits."
                },
                {
                  icon: <TrendingUp className="text-yellow-400" size={18} />,
                  title: "BUILT FOR ENGAGEMENT",
                  desc: "Optimized for retention, saves, shares, and conversions."
                }
              ].map((feat, idx) => (
                <div key={idx} className="flex gap-3.5 bg-[#070709] border border-zinc-900 p-5 rounded-2xl transition-all duration-300 hover:border-zinc-800">
                  <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-bebas text-lg text-white tracking-wider uppercase font-bold">{feat.title}</h4>
                    <p className="text-zinc-400 text-xs font-sans mt-1 leading-relaxed font-light">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered VIEW WORKS button - Redesigned to be highly noticeable, glowing & premium */}
            <div className="pt-12 pb-12 flex flex-col items-center space-y-6 bg-gradient-to-b from-yellow-400/5 via-transparent to-transparent border border-zinc-900/50 p-6 sm:p-8 rounded-3xl mt-8 max-w-4xl mx-auto shadow-[0_4px_30px_rgba(0,0,0,0.4)] relative overflow-hidden">
              {/* Abstract subtle backglow */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-yellow-400/10 rounded-full blur-[60px] pointer-events-none"></div>

              {/* Bouncing attention-grabber */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-black font-bebas text-xs sm:text-sm tracking-widest uppercase font-black shadow-[0_0_20px_rgba(234,179,8,0.3)] animate-bounce">
                <span>👇 MY COMPLETED CLIENT WORKS ARE HERE 👇</span>
              </div>

              {/* Pulsating premium accent line */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0a0a0d] border border-yellow-400/30 text-yellow-400 font-mono text-xs tracking-wider uppercase">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                </span>
                <span>🔥 DIRECT LINK TO JC FREELANCER GOOGLE DRIVE FOLDER</span>
              </div>

              {/* Massive Glowing Gold Button */}
              <div className="relative group w-full max-w-2xl flex justify-center">
                {/* Golden Animated Background Glow Effect */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition duration-300 group-hover:duration-200 animate-pulse"></div>
                
                <a
                  href={getValidDriveUrl(googleDriveLink)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full inline-flex items-center justify-center gap-4 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 text-black font-bebas text-2xl sm:text-3xl md:text-4xl tracking-wide font-black px-8 sm:px-12 py-5 sm:py-6 rounded-2xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] border border-yellow-300/30 shadow-2xl group uppercase select-none text-center"
                >
                  <FolderOpen size={30} className="group-hover:rotate-12 transition-transform text-black shrink-0 animate-pulse" />
                  <span>VIEW WORKS (JC PORTFOLIO)</span>
                  <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform text-black shrink-0" />
                </a>
              </div>

              {/* Helpful descriptive banner */}
              <div className="bg-[#050507] border border-zinc-900 px-5 py-3 rounded-xl max-w-lg text-center">
                <p className="text-[11px] sm:text-xs text-zinc-400 font-sans font-light leading-relaxed">
                  📢 <span className="text-yellow-400 font-semibold font-mono">CLIENT NOTICE:</span> This folder contains all organized video editing files, high-retention UGC clips, real estate cinematics, and raw proof of work assets.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Interactive Mobile Feed Emulator */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[340px] aspect-[9/19] rounded-[48px] border-4 border-zinc-800 bg-[#030303] shadow-[0_25px_60px_-15px_rgba(234,179,8,0.08)] p-3 overflow-hidden flex flex-col justify-between">
                
                {/* Phone Speaker & Camera Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-2xl z-40 flex items-center justify-center">
                  <div className="w-12 h-1 bg-zinc-900 rounded-full mb-1"></div>
                </div>

                {/* Simulated Content Area */}
                <div className={`relative w-full h-full rounded-[38px] overflow-hidden flex flex-col justify-between p-4 ${activeVideo.visualElements.backgroundClass} transition-all duration-500`}>
                  
                  {/* Real Video Embed Layer (YouTube, TikTok, or MP4) */}
                  {customVideoUrls[activeVideo.id] && (() => {
                    const embed = getEmbeddableVideo(customVideoUrls[activeVideo.id]);
                    if (!embed) return null;
                    if (embed.type === 'youtube') {
                      return (
                        <iframe 
                          src={embed.url}
                          className="absolute inset-0 w-full h-full rounded-[34px] border-0 z-10"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      );
                    } else if (embed.type === 'tiktok') {
                      return (
                        <iframe 
                          src={embed.url}
                          className="absolute inset-0 w-full h-full rounded-[34px] border-0 z-10"
                          allowFullScreen
                        />
                      );
                    } else {
                      return (
                        <video 
                          src={embed.url}
                          controls
                          loop
                          autoPlay
                          muted
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover rounded-[34px] z-10"
                        />
                      );
                    }
                  })()}
                  
                  {/* Video Title Bar / Platform Icon Header */}
                  <div className="flex items-center justify-between z-30 pt-3">
                    <span className="text-[10px] font-mono text-white/40 tracking-wider">
                      JCM.MEDIA SIMULATOR v1.2
                    </span>
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10">
                      <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping"></div>
                      <span className="text-[8px] font-mono text-yellow-400 uppercase font-bold tracking-widest">
                        LIVE DEMO
                      </span>
                    </div>
                  </div>

                  {/* Active Simulated Editing Element Layers */}
                  <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden py-16 px-6">
                    {/* Floating Hearts Animation */}
                    {floatingHearts.map((heart) => (
                      <div 
                        key={heart.id} 
                        className="absolute bottom-20 text-rose-500"
                        style={{ 
                          left: `${heart.left}%`, 
                          opacity: 0,
                          transform: 'translateY(-120px) scale(1.5)',
                          animation: 'heartRise 1.2s forwards',
                          animationDelay: `${heart.delay}s`
                        }}
                      >
                        <Heart fill="currentColor" size={24} />
                      </div>
                    ))}

                    {/* Interactive overlay element items that appear as video plays */}
                    {activeVideo.visualElements.elements.map((el, i) => {
                      if (el.type === 'box') {
                        return (
                          <div 
                            key={i} 
                            className="absolute bg-yellow-400 text-black font-bebas text-xs font-bold tracking-widest px-2.5 py-1 rounded-md shadow-md animate-pulse uppercase"
                            style={{ top: el.top, left: el.left }}
                          >
                            {el.content}
                          </div>
                        );
                      }
                      if (el.type === 'sticker') {
                        return (
                          <div 
                            key={i} 
                            className="absolute bg-black/80 border border-yellow-400/40 text-yellow-400 text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-full uppercase"
                            style={{ top: el.top, left: el.left }}
                          >
                            {el.content}
                          </div>
                        );
                      }
                      if (el.type === 'chart') {
                        return (
                          <div 
                            key={i} 
                            className="absolute bg-emerald-500/10 border border-emerald-500 text-emerald-400 text-[9px] font-mono tracking-widest px-2 py-1 rounded-md flex items-center gap-1"
                            style={{ top: el.top, left: el.left }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                            {el.content}
                          </div>
                        );
                      }
                      return (
                        <div 
                          key={i} 
                          className="absolute text-[9px] font-mono text-zinc-500 italic uppercase"
                          style={{ top: el.top, left: el.left }}
                        >
                          {el.content}
                        </div>
                      );
                    })}

                    {/* Simulated Sound Wave lines visualizer */}
                    {isPlaying && (
                      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 flex items-end gap-1.5 h-10">
                        {Array.from({ length: 8 }).map((_, j) => {
                          const randHeight = [16, 28, 40, 24, 32, 12, 36, 20][j];
                          return (
                            <div 
                              key={j} 
                              className={`w-1 rounded-full bg-gradient-to-t ${activeVideo.accentColor}`}
                              style={{ 
                                height: `${randHeight}px`,
                                animationDelay: `${j * 0.15}s`
                              }}
                            ></div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* BOTTOM OVERLAYS & CONTROLS */}
                  <div className="z-30 w-full mt-auto flex flex-col space-y-4">
                    
                    {/* Sync Subtitles Overlay - Pops in center */}
                    <div className="bg-black/60 backdrop-blur-sm border border-zinc-900 rounded-2xl p-4 text-center min-h-[75px] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute top-1 left-2 text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                        🎬 Pop Caption
                      </div>
                      <p className="font-bebas text-xl md:text-2xl text-white font-extrabold uppercase tracking-wide leading-tight transition-all duration-100 transform scale-105 animate-pulse">
                        {currentCaption.text.split(" ").map((word, wIdx) => {
                          const isYellow = word.match(/STOP|LATEST|AI|TAXES|LOOPHOLE|TOKYO|CYBER-PUNK|BEAT|BUY|SKINCARE/i);
                          return (
                            <span 
                              key={wIdx} 
                              className={`${isYellow ? 'text-yellow-400 underline decoration-yellow-400/40 glow-yellow' : 'text-white'} mx-0.5`}
                            >
                              {word}
                            </span>
                          );
                        })}
                      </p>
                    </div>

                    {/* Title and descriptions */}
                    <div className="flex justify-between items-end gap-3">
                      <div className="space-y-1.5 max-w-[80%]">
                        <span className="text-[10px] font-mono text-yellow-400 uppercase tracking-wider font-bold">
                          @{activeVideo.category.replace(/ /g, "").toLowerCase()}
                        </span>
                        <h4 className="text-white text-xs font-semibold leading-tight font-sans">
                          {activeVideo.title}
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {activeVideo.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[9px] text-zinc-400 font-mono">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right-aligned TikTok social action rail */}
                      <div className="flex flex-col items-center space-y-3 shrink-0">
                        
                        {/* Profile Bubble */}
                        <div className="w-8 h-8 rounded-full border border-yellow-400 bg-zinc-900 flex items-center justify-center font-bebas text-xs text-yellow-400 font-bold shadow-md">
                          JC
                        </div>

                        {/* Likes */}
                        <button 
                          onClick={() => handleLikeClick(activeVideo.id)}
                          className="flex flex-col items-center cursor-pointer transition-transform hover:scale-110 active:scale-95 group/btn"
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-black/60 border border-white/10 ${
                            isLiked[activeVideo.id] ? 'text-rose-500 border-rose-500/20' : 'text-white group-hover/btn:text-rose-400'
                          }`}>
                            <Heart fill={isLiked[activeVideo.id] ? "currentColor" : "none"} size={14} />
                          </div>
                          <span className="text-[9px] font-mono text-zinc-300 mt-1">
                            {((activeVideo.likes + (likeIncrements[activeVideo.id] || 0)) / 1000).toFixed(1)}k
                          </span>
                        </button>

                        {/* Comments */}
                        <button 
                          onClick={() => setShowComments(true)}
                          className="flex flex-col items-center cursor-pointer hover:scale-110"
                        >
                          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-black/60 border border-white/10 text-white">
                            <MessageSquare size={14} />
                          </div>
                          <span className="text-[9px] font-mono text-zinc-300 mt-1">
                            {activeVideo.commentsCount}
                          </span>
                        </button>

                        {/* Share */}
                        <button 
                          onClick={() => handleCopy(window.location.href, 'portfolio_link')}
                          className="flex flex-col items-center cursor-pointer hover:scale-110"
                        >
                          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-black/60 border border-white/10 text-white">
                            <Share2 size={14} />
                          </div>
                          <span className="text-[9px] font-mono text-zinc-300 mt-1">
                            Share
                          </span>
                        </button>

                      </div>
                    </div>

                    {/* Progress Slider timeline */}
                    <div className="space-y-1">
                      <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden relative">
                        <div 
                          className="h-full bg-yellow-400 absolute left-0 top-0 transition-all duration-100"
                          style={{ width: `${(videoTime / 8) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500">
                        <span>0:0{Math.floor(videoTime)}s</span>
                        <span>0:08s</span>
                      </div>
                    </div>

                    {/* Audio track overlay */}
                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-zinc-900/60 p-2 rounded-xl">
                      <div className="w-6 h-6 rounded-md bg-yellow-400 flex items-center justify-center text-black shrink-0 animate-spin" style={{ animationDuration: '4s' }}>
                        <Music size={12} />
                      </div>
                      <div className="flex flex-col overflow-hidden w-full">
                        <span className="text-[9px] font-mono text-white leading-none tracking-wide truncate">
                          Original Sound - Edited by John Chris
                        </span>
                        <span className="text-[8px] font-mono text-zinc-500 leading-none truncate mt-0.5">
                          Premiere Pro • Sound Design Sync
                        </span>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Bottom Bar: Interactive Play Controls */}
                <div className="py-2.5 px-4 flex items-center justify-between border-t border-zinc-900/60 mt-1 z-30">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-zinc-400 hover:text-yellow-400 transition-colors"
                    title={isPlaying ? "Pause simulated playback" : "Play simulated playback"}
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
                  </button>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setCurrentVideoIdx(prev => (prev === 0 ? videoDemos.length - 1 : prev - 1))}
                      className="text-xs font-bebas text-zinc-500 hover:text-white px-2 py-1 bg-zinc-900 rounded border border-zinc-800 transition-all cursor-pointer"
                    >
                      PREV
                    </button>
                    <span className="text-xs font-mono text-zinc-400">
                      0{currentVideoIdx + 1} / 0{videoDemos.length}
                    </span>
                    <button 
                      onClick={() => setCurrentVideoIdx(prev => (prev === videoDemos.length - 1 ? 0 : prev + 1))}
                      className="text-xs font-bebas text-yellow-400 hover:text-yellow-500 px-2 py-1 bg-zinc-900 rounded border border-yellow-400/20 transition-all cursor-pointer"
                    >
                      NEXT
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Selected Works List / Project Description */}
            <div className="lg:col-span-6 flex flex-col space-y-6">
              
              <div className="space-y-2">
                <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
                  ACTIVE EDIT DETAILS ———
                </span>
                <h3 className="font-bebas text-3xl sm:text-5xl text-white uppercase tracking-wide">
                  {activeVideo.title}
                </h3>
                <div className="inline-flex">
                  <span className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-mono text-xs px-3 py-1 rounded-full uppercase">
                    {activeVideo.category}
                  </span>
                </div>
              </div>

              <p className="text-zinc-300 text-base leading-relaxed font-sans font-light">
                {activeVideo.description}
              </p>

              {/* Editing Highlights inside the active video */}
              <div className="space-y-3.5 bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl">
                <h4 className="text-sm font-mono text-white font-bold uppercase tracking-wider mb-2">
                  Key Technical Edits in this loop:
                </h4>
                
                {[
                  { title: "Hook-First visual pop", desc: "First 1.5 seconds feature rapid camera shake and popping subtitles to secure reader interest." },
                  { title: "Layered Auditory FX", desc: "Added high-impact whoosh sounds, deep risers, and beat sync highlights to support dynamic animations." },
                  { title: "Cinematic Grade Filter", desc: "Graded using custom DaVinci grading setups to highlight contrast and give a premium feel." },
                  { title: "Precision Zooms & Cuts", desc: "Eliminated unnecessary silences and integrated rhythmic punch-ins to maintain maximum focus." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-5 h-5 rounded bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400 shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <div>
                      <span className="text-xs text-white font-bold font-sans block">{item.title}</span>
                      <span className="text-xs text-zinc-400 font-light font-sans block mt-0.5">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Carousel selector */}
              <div className="space-y-3">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
                  Select Video Style to Load in Simulator:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {videoDemos.map((demo, idx) => (
                    <button
                      key={demo.id}
                      onClick={() => setCurrentVideoIdx(idx)}
                      className={`p-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                        currentVideoIdx === idx 
                          ? 'bg-yellow-400/5 border-yellow-400 text-yellow-400' 
                          : 'bg-zinc-950/80 border-zinc-900 text-zinc-400 hover:border-zinc-850 hover:text-white'
                      }`}
                    >
                      <span className="font-bebas text-sm block uppercase truncate">{demo.title}</span>
                      <span className="text-[9px] font-mono block text-zinc-500 mt-1 uppercase truncate">{demo.category.split(" ")[0]} Style</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Video URL Linker Input & Google Drive Linker */}
              <div className="bg-[#070709] border border-zinc-900 rounded-2xl p-5 space-y-5">
                
                {/* 1. Google Drive Custom Linker */}
                <div className="space-y-3 pb-4 border-b border-zinc-900/80">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ExternalLink size={16} className="text-yellow-400" />
                      <span className="font-bebas text-lg tracking-wider text-white">📂 Your Real Google Drive Link</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed">
                    Paste your actual Google Drive folder link (e.g., your <span className="text-white font-semibold">jc freelancer folder</span>) below. When clients click the massive glowing <span className="text-yellow-400 font-semibold">"VIEW WORKS"</span> button above, they will go straight to your shared drive!
                  </p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="E.g. https://drive.google.com/drive/folders/..." 
                      value={googleDriveLink}
                      onChange={(e) => saveGoogleDriveLink(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 rounded-xl px-3.5 py-2.5 text-xs font-sans text-white placeholder:text-zinc-600 transition-all outline-none"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-zinc-950 p-2.5 rounded-xl border border-zinc-900 text-[10px] font-mono text-zinc-500">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></div>
                      <span className="truncate">Currently linking to: <span className="text-yellow-400 select-all font-semibold break-all">{getValidDriveUrl(googleDriveLink)}</span></span>
                    </div>
                    <a
                      href={getValidDriveUrl(googleDriveLink)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 bg-yellow-400/10 hover:bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 px-2.5 py-1 rounded text-[9px] font-bebas tracking-wider transition-all text-center"
                    >
                      TEST LINK ↗
                    </a>
                  </div>
                </div>

                {/* 2. Custom Video Linker */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Video size={16} className="text-yellow-400" />
                      <span className="font-bebas text-lg tracking-wider text-white">🔗 Link Your Real Video (Optional)</span>
                    </div>
                    {customVideoUrls[activeVideo.id] && (
                      <button 
                        onClick={() => removeCustomVideoUrl(activeVideo.id)}
                        className="text-[10px] font-mono text-red-400 hover:text-red-300 underline cursor-pointer"
                      >
                        Clear Link
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed">
                    Want to showcase your own video here? Paste any link from <span className="text-white font-semibold">YouTube Shorts, TikTok,</span> or a direct <span className="text-white font-semibold">.mp4</span> file link to play it live inside the simulator!
                  </p>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="E.g. https://www.youtube.com/shorts/eD3W8b..." 
                      value={customVideoUrls[activeVideo.id] || ''}
                      onChange={(e) => saveCustomVideoUrl(activeVideo.id, e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 rounded-xl px-3.5 py-2.5 text-xs font-sans text-white placeholder:text-zinc-600 transition-all outline-none"
                    />
                  </div>
                  {customVideoUrls[activeVideo.id] ? (
                    <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-xl">
                      <CheckCircle2 size={12} className="shrink-0" />
                      <span>Active: Your custom video has been successfully loaded into the simulator!</span>
                    </div>
                  ) : (
                    <div className="text-[10px] font-mono text-zinc-500 bg-zinc-950 p-2.5 rounded-xl border border-zinc-900 flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400/80 animate-pulse"></div>
                      <span>Displaying pre-designed interactive animated sample. Paste your link to replace.</span>
                    </div>
                  )}
                </div>

                {/* Share Link for Clients */}
                {(Object.keys(customVideoUrls).length > 0 || googleDriveLink !== 'https://drive.google.com') && (
                  <div className="mt-4 pt-4 border-t border-zinc-900 space-y-3">
                    <div className="flex items-center gap-2">
                      <Share2 size={15} className="text-yellow-400" />
                      <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider font-semibold">Share with Clients:</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                      Because this website runs in the browser, regular links won't show your custom videos or Google Drive link to other people. Copy this special generated link so your clients can instantly see your custom setup!
                    </p>
                    <button
                      onClick={handleCopyShareLink}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-350 hover:to-amber-450 text-black font-semibold rounded-xl py-2 px-3 text-xs tracking-wider font-bebas transition-all duration-300 transform active:scale-[0.98] cursor-pointer"
                    >
                      {copiedShareLink ? (
                        <>
                          <Check size={14} className="animate-bounce" />
                          <span>COPIED SHARE LINK!</span>
                        </>
                      ) : (
                        <>
                          <Share2 size={14} />
                          <span>COPY CLIENT-READY PORTFOLIO LINK</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* COMMENTS DRAWER MODAL OVERLAY IN SIMULATOR */}
          {showComments && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-[#0c0c0e] border border-zinc-800 rounded-3xl w-full max-w-[400px] p-6 space-y-4 relative">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={16} className="text-yellow-400" />
                    <span className="font-bebas text-lg tracking-wider text-white">Client Feedback Reviews</span>
                  </div>
                  <button 
                    onClick={() => setShowComments(false)}
                    className="text-zinc-500 hover:text-white text-xs font-mono border border-zinc-900 bg-zinc-950 px-2.5 py-1 rounded-md"
                  >
                    CLOSE
                  </button>
                </div>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {[
                    { user: "SMDC Real Estate Team", rate: "★★★★★", comment: "John delivered exceptional work. The pacing, hooks, and subtitles were spot on. Highly recommended for Upwork projects!", channel: "TikTok Ad Client" },
                    { user: "ABCLOTHING Lifestyle", rate: "★★★★★", comment: "The TikTok ad edits were clean, on-brand, and easy to use for our campaigns. Great communication and super smooth pacing!", channel: "Reels Campaign Client" },
                    { user: "Organic Shirt Co.", rate: "★★★★★", comment: "Professional, fast, and high-retention video. Our views jumped by 150%! Excellent sound editing.", channel: "Shorts Channel Client" }
                  ].map((comm, idx) => (
                    <div key={idx} className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-900 space-y-1.5">
                      <div className="flex justify-between items-center text-[11px] font-mono">
                        <span className="text-white font-bold">{comm.user}</span>
                        <span className="text-yellow-400">{comm.rate}</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                        "{comm.comment}"
                      </p>
                      <span className="text-[9px] font-mono text-zinc-600 uppercase block">
                        Verified {comm.channel}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <p className="text-[10px] font-mono text-zinc-500 text-center">
                    All reviews are gathered from real Upwork milestones and client retainers.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* EXPERIENCE & CREATIVE JOURNEY TIMELINE */}
      <section id="experience" className="py-20 bg-zinc-950/20 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Huge Headlines */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
                EXPERIENCE ———
              </span>
              <h2 className="font-bebas text-5xl sm:text-7xl text-white font-black uppercase tracking-tight leading-none">
                EXPERIENCE & <br />
                <span className="text-yellow-400 glow-yellow">CREATIVE JOURNEY</span>
              </h2>
              <p className="text-zinc-400 text-sm font-sans font-light leading-relaxed">
                Over 3 years in video production, I've honed every aspect of the visual narrative—from fast-paced cuts to complete sound design and professional color grading. Here is my professional creative timeline.
              </p>

              {/* Software Suite Showcase */}
              <div className="bg-[#0a0a0c] border border-zinc-900 p-6 rounded-2xl space-y-4">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                  🎛️ SOFTWARES OF CHOICE
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    "Premiere Pro", "After Effects", "DaVinci", "CapCut Pro", "Photoshop", "AI Gen Tools"
                  ].map((tool, i) => (
                    <div key={i} className="bg-zinc-950 border border-zinc-900 px-3 py-2 rounded-lg text-center font-mono text-[10px] text-zinc-300">
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Timeline Card Steps */}
            <div className="lg:col-span-7 space-y-6">
              
              {[
                {
                  year: "2024 - PRESENT",
                  title: "Freelance Short-Form Video Editor",
                  company: "Upwork Retainers & Brands",
                  desc: "Dedicated specialized editor focusing entirely on high-converting short-form formats. Handled video pacing, AI-generated assets, dynamic captions, and sound effects for e-commerce, fitness, and business coaches. Scaled multiple accounts to millions of monthly organic impressions."
                },
                {
                  year: "2023 - 2024",
                  title: "Video Editor & Assistant Colorist",
                  company: "Boutique Production Studio",
                  desc: "Specialized in professional color grading, audio leveling, and visual effects assets. Collaborated with marketing directors to structure YouTube formats and Facebook ad video scripts, optimizing viewer hook percentage by 30%."
                },
                {
                  year: "2022 - 2023",
                  title: "Digital Video Production Specialist",
                  company: "Creative Media Agency",
                  desc: "Drafted storyboards, captured high-quality camera feeds, and processed primary video assemblies. Mastered Adobe Creative Cloud suites, focusing heavily on transitions, timing, dynamic subtitles, and high-quality pacing layouts."
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-[#09090b] border border-zinc-900 p-6 rounded-2xl relative overflow-hidden group hover:border-yellow-400/20 transition-all duration-300">
                  <div className="absolute top-0 left-0 w-[3px] h-full bg-zinc-800 group-hover:bg-yellow-400 transition-colors"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-900/40">
                    <div className="space-y-0.5">
                      <h4 className="font-bebas text-2xl text-white uppercase tracking-wide">
                        {item.title}
                      </h4>
                      <span className="text-xs text-zinc-500 font-mono">
                        {item.company}
                      </span>
                    </div>
                    <span className="bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-[10px] font-mono tracking-wider px-3 py-1 rounded-full uppercase shrink-0 self-start sm:self-center">
                      {item.year}
                    </span>
                  </div>

                  <p className="text-zinc-400 text-xs sm:text-sm font-sans font-light leading-relaxed mt-4">
                    {item.desc}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
              TESTIMONIALS ———
            </span>
            <h2 className="font-bebas text-5xl sm:text-7xl text-white font-black uppercase tracking-tight leading-none">
              CLIENT <span className="text-yellow-400">FEEDBACK REVIEWS</span>
            </h2>
            <p className="text-zinc-500 font-mono text-xs tracking-wider max-w-xl">
              Here is what my clients say about our short-form video collaborations and the results we achieved.
            </p>
            <div className="w-20 h-[3px] bg-yellow-400 mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {[
              {
                text: "John delivered exceptional work. The edits were clean, engaging, and exactly what we needed to launch our TikTok products.",
                user: "SMDC Marketing Team",
                service: "Real Estate Cinematics",
                stars: 5
              },
              {
                text: "The TikTok ad creatives were clean, on-brand, and easy to use for our campaigns. Great communication and super smooth pacing!",
                user: "ABCLOTHING Lifestyle",
                service: "UGC TikTok Video Ads",
                stars: 5
              },
              {
                text: "John created highly engaging content that made our brand look incredibly professional. Excellent use of captions and sound design.",
                user: "Organic Shirt Co.",
                service: "YouTube Shorts Editing",
                stars: 5
              },
              {
                text: "Highly recommended for any serious content creator. His transitions and custom sound effects keep viewers locked in until the very end.",
                user: "WRLD KICKS Studio",
                service: "Instagram Reels Campaign",
                stars: 5
              },
              {
                text: "Fast turnarounds, receptive to feedback, and extremely creative ideas. Scaled our video views significantly in just 2 weeks.",
                user: "TLC Trading Group",
                service: "AI Video Generation",
                stars: 5
              },
              {
                text: "The color grading and clean subtitles made a huge difference. He took our boring raw video and made it look like a high-budget commercial.",
                user: "More Businesses Inc.",
                service: "Corporate Short Form",
                stars: 5
              }
            ].map((test, i) => (
              <div key={i} className="bg-[#09090b] border border-zinc-900 p-6 rounded-2xl flex flex-col justify-between group hover:border-yellow-400/20 transition-all duration-300">
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: test.stars }).map((_, sIdx) => (
                      <Star key={sIdx} size={14} className="text-yellow-400" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-xs sm:text-sm font-sans font-light leading-relaxed italic">
                    "{test.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-white font-bold block font-sans">{test.user}</span>
                    <span className="text-[10px] text-zinc-500 font-mono block mt-0.5">{test.service}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                    <Award size={14} />
                  </div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT & WORK TOGETHER SECTION */}
      <section id="contact" className="py-20 bg-zinc-950/20 border-t border-zinc-950 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Huge CTA Typography & Action contacts */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-yellow-400 font-mono text-xs tracking-widest uppercase font-bold">
                LET'S WORK TOGETHER ———
              </span>
              <h2 className="font-bebas text-5xl sm:text-7xl lg:text-[5.5rem] text-white font-black uppercase tracking-tight leading-none">
                LET'S CREATE <br />
                SOMETHING <br />
                THAT <span className="text-yellow-400 glow-yellow">PERFORMS</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base font-sans font-light leading-relaxed max-w-sm">
                Have an active project in mind? Let's bring your video ideas to life with high-retention edits and high-converting layouts.
              </p>

              {/* Direct channels */}
              <div className="space-y-3.5 pt-4">
                {[
                  { label: "WhatsApp", val: "+63 969 013 5745", link: "https://wa.me/639690135745" },
                  { label: "Telegram", val: "+63 962 373 1073", link: "https://t.me/+639623731073" },
                  { label: "Email", val: "magbanuajohnchris7@gmail.com", link: "mailto:magbanuajohnchris7@gmail.com" },
                  { label: "Upwork Profile", val: "John Chris M. - Short-Form Editor", link: "https://upwork.com" }
                ].map((ch, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 bg-[#0a0a0c] border border-zinc-900 rounded-xl group/ch">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">{ch.label}</span>
                      <span className="text-xs sm:text-sm text-white font-semibold block">{ch.val}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => handleCopy(ch.val, ch.label)}
                        className="text-[10px] font-mono bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-zinc-400 px-2 py-1 rounded cursor-pointer transition-colors"
                      >
                        {copiedText === ch.label ? "COPIED" : "COPY"}
                      </button>
                      <a 
                        href={ch.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-zinc-500 hover:text-yellow-400 transition-colors p-1"
                        title={`Open ${ch.label}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Custom Message Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#09090b] border border-zinc-900 p-6 sm:p-8 rounded-3xl relative">
                
                {formSubmitted ? (
                  <div className="py-12 px-4 text-center flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="font-bebas text-3xl text-white uppercase tracking-wider">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-zinc-400 text-sm font-sans font-light max-w-sm leading-relaxed">
                      Thank you! I have received your project details. John Chris will review them and get back to you within 24 hours. Let's build something epic!
                    </p>
                    <button 
                      onClick={resetForm}
                      className="mt-4 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white text-xs font-bebas tracking-wider px-5 py-2.5 rounded-lg cursor-pointer"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-900/60">
                      <h3 className="font-bebas text-2xl text-white uppercase tracking-wide">
                        Send Me A Message
                      </h3>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                        EST. REPLY: &lt; 24h
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                          Your Name
                        </label>
                        <input 
                          type="text" 
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors"
                        />
                      </div>
                      
                      {/* Email */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                          Your Email
                        </label>
                        <input 
                          type="email" 
                          required
                          placeholder="juan@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Project Type */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                          Project Type
                        </label>
                        <select 
                          value={formData.projectType}
                          onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
                        >
                          <option>TikTok/Shorts Editing</option>
                          <option>Instagram Reels Editing</option>
                          <option>AI UGC Ad Generation</option>
                          <option>Long-Term Content Retainer</option>
                          <option>Custom One-off Milestone</option>
                        </select>
                      </div>

                      {/* Budget */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                          Budget Range
                        </label>
                        <select 
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
                        >
                          <option>&lt; $500</option>
                          <option>$500 - $1,000</option>
                          <option>$1,000 - $3,000</option>
                          <option>$3,000+</option>
                        </select>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2">
                      <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                        Tell Me About Your Project
                      </label>
                      <textarea 
                        rows={4}
                        required
                        placeholder="Describe your video requirements, current social channel links, pacing styles, references, or timeline..."
                        value={formData.details}
                        onChange={(e) => setFormData({...formData, details: e.target.value})}
                        className="w-full bg-zinc-950 border border-zinc-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black text-lg font-bebas font-extrabold tracking-wider py-4 rounded-xl shadow-[0_4px_20px_rgba(234,179,8,0.2)] transition-all hover:scale-[1.01] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          SENDING MESSAGE...
                        </>
                      ) : (
                        <>
                          <Send size={16} /> SEND MESSAGE
                        </>
                      )}
                    </button>

                  </form>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-950 bg-[#030303] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center font-bebas text-black text-xl font-bold tracking-tight">
              JC
            </div>
            <span className="font-bebas text-xl text-white tracking-wide">
              JCM.<span className="text-yellow-400">MEDIA</span>
            </span>
          </div>

          <p className="text-zinc-600 font-mono text-[10px] tracking-wide text-center md:text-left">
            © {new Date().getFullYear()} John Chris Magbanua. All rights reserved. • Built with clean minimalist code.
          </p>

          <div className="flex items-center gap-6 text-zinc-500 font-bebas text-sm tracking-widest uppercase">
            <a href="#home" className="hover:text-yellow-400 transition-colors">HOME</a>
            <span>•</span>
            <a href="#portfolio" className="hover:text-yellow-400 transition-colors">PORTFOLIO</a>
            <span>•</span>
            <a href="#contact" className="hover:text-yellow-400 transition-colors">CONTACT</a>
          </div>

        </div>
      </footer>

    </div>
  );
}
