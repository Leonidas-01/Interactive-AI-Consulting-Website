import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Brain, Database, BarChart2, ChevronRight, Menu, X,
  MessageSquare, Send, Bot, User, ArrowRight, Check,
  Zap, Shield, TrendingUp, Star, Linkedin, Github, Globe,
  Layers, Activity, Cpu, Tag, Clock, Award, Sparkles,
  ChevronDown, Mail, MapPin, Eye, Target, Network,
} from "lucide-react";

/* ─── Chart data ─────────────────────────────────────────────────── */
const revenueData = [
  { month: "Jan", actual: 420, projected: 380 },
  { month: "Feb", actual: 380, projected: 420 },
  { month: "Mar", actual: 510, projected: 460 },
  { month: "Apr", actual: 580, projected: 520 },
  { month: "May", actual: 640, projected: 590 },
  { month: "Jun", actual: 720, projected: 650 },
  { month: "Jul", actual: 810, projected: 740 },
  { month: "Aug", actual: 880, projected: 820 },
];

const modelData = [
  { name: "NLP v3", accuracy: 97.2 },
  { name: "Vision v2", accuracy: 98.7 },
  { name: "Forecast", accuracy: 94.1 },
  { name: "Anomaly", accuracy: 96.5 },
  { name: "Classify", accuracy: 99.1 },
];

const pipelineData = [
  { stage: "Ingest", throughput: 2400, errors: 12 },
  { stage: "Clean", throughput: 2350, errors: 8 },
  { stage: "Label", throughput: 2280, errors: 5 },
  { stage: "Validate", throughput: 2270, errors: 3 },
  { stage: "Export", throughput: 2260, errors: 2 },
];

/* ─── AI response engine ─────────────────────────────────────────── */
function getAIResponse(msg: string): string {
  const t = msg.toLowerCase();
  if (/\b(hi|hello|hey)\b/.test(t))
    return "Hello! I'm Apex, NeuralEdge's AI assistant. I can tell you about our Data Annotation, Business Intelligence, and AI Consulting services. What would you like to explore?";
  if (/\b(annotation|label|labeling|tag|dataset)\b/.test(t))
    return "Our Data Annotation division delivers enterprise-grade labeling with 98.7% accuracy across computer vision (bounding boxes, segmentation, keypoints), NLP (entity recognition, sentiment, intent), and audio. We've labeled over 10M data points for Fortune 500 clients in healthcare, automotive, and retail.";
  if (/\b(bi|business intelligence|dashboard|analytics|report|visualization|insight)\b/.test(t))
    return "NeuralEdge BI transforms raw enterprise data into real-time decision intelligence. We build custom dashboards in Power BI, Tableau, and Looker — with predictive analytics layers on top. Our clients see an average 73% reduction in time-to-insight and clear ROI within 90 days.";
  if (/\b(consult|strategy|roadmap|advisory|transform|ai plan)\b/.test(t))
    return "Our AI Consulting practice offers end-to-end strategy and implementation. Services include AI readiness assessment, MLOps architecture design, model selection, responsible AI governance, and C-suite advisory. We've guided 200+ enterprises through successful AI transformations.";
  if (/\b(price|cost|pricing|quote|budget)\b/.test(t))
    return "Our engagements are scoped to your needs. Data Annotation pilots start at $5K/month, BI implementations from $15K, and AI Consulting retainers from $25K/month. Enterprise contracts include SLAs and dedicated support. Want me to connect you with our solutions team for a custom estimate?";
  if (/\b(demo|schedule|meeting|call|book|contact)\b/.test(t))
    return "I'd love to set that up! Our team is available Mon–Fri, 9AM–6PM EST. You can book a 30-minute discovery call directly via the contact form, or share your email and a solutions architect will reach out within 2 business hours. What service area interests you most?";
  if (/\b(case study|client|result|success|example)\b/.test(t))
    return "Recent highlights: We helped a Tier-1 bank reduce fraud detection false positives by 62% using a custom ML pipeline. For a leading EHR provider, we annotated 2.3M medical images at 99.1% accuracy. And we built a real-time supply chain BI dashboard for a global retailer that saved $4.2M in Q1 alone.";
  return "Great question. NeuralEdge combines cutting-edge AI research with enterprise delivery — 150+ engineers, 500+ deployed models, zero-hallucination data pipelines. Whether you need precision data, actionable analytics, or end-to-end AI strategy, we've delivered it at scale. What specific challenge can I help you solve?";
}

/* ─── Annotation playground data ────────────────────────────────── */
const GRID_COLS = 8;
const GRID_ROWS = 5;
const LABEL_COLORS: Record<string, string> = {
  Object: "#06b6d4",
  Person: "#8b5cf6",
  Vehicle: "#10b981",
  Text: "#f59e0b",
};
const LABELS = Object.keys(LABEL_COLORS);

/* ─── Main component ─────────────────────────────────────────────── */
export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dashTab, setDashTab] = useState<"revenue" | "models" | "pipeline">("revenue");
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! I'm Apex, your NeuralEdge AI assistant. Ask me anything about our services, pricing, or how we can accelerate your AI journey." },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [counters, setCounters] = useState({ models: 0, accuracy: 0, clients: 0, datapoints: 0 });
  const [annotated, setAnnotated] = useState<Record<number, string>>({});
  const [activeLabel, setActiveLabel] = useState("Object");
  const [liveCount, setLiveCount] = useState(124318);
  const [emailInput, setEmailInput] = useState("");
  const [booked, setBooked] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  /* scroll nav effect */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* live annotation counter */
  useEffect(() => {
    const id = setInterval(() => {
      setLiveCount(c => c + Math.floor(Math.random() * 12 + 3));
    }, 800);
    return () => clearInterval(id);
  }, []);

  /* auto-scroll chat */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  /* neural network canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const N = 75;
    type Node = { x: number; y: number; vx: number; vy: number; r: number; p: number };
    const nodes: Node[] = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.5 + 0.8,
      p: Math.random() * Math.PI * 2,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    canvas.addEventListener("mousemove", onMove);

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.p += 0.018;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        const dx = n.x - mouse.x, dy = n.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 130 && d > 0) { n.x += (dx / d) * 1.8; n.y += (dy / d) * 1.8; }
      }

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 145) {
            const a = (1 - d / 145) * 0.38;
            const useCyan = (i * j) % 5 !== 0;
            ctx.strokeStyle = useCyan ? `rgba(6,182,212,${a})` : `rgba(139,92,246,${a})`;
            ctx.lineWidth = 0.55;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const pf = (Math.sin(n.p) + 1) * 0.5;
        const a = 0.45 + pf * 0.55;
        ctx.fillStyle = `rgba(6,182,212,${a})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + pf * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
    };
  }, []);

  /* stats counter */
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || statsVisible) return;
        setStatsVisible(true);
        const dur = 2200;
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          setCounters({
            models: Math.floor(500 * e),
            accuracy: parseFloat((98.7 * e).toFixed(1)),
            clients: Math.floor(200 * e),
            datapoints: parseFloat((10 * e).toFixed(1)),
          });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) ob.observe(statsRef.current);
    return () => ob.disconnect();
  }, [statsVisible]);

  /* chat send */
  const sendChat = () => {
    const text = chatInput.trim();
    if (!text || typing) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setChatInput("");
    setTyping(true);
    const reply = getAIResponse(text);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: reply }]);
      setTyping(false);
    }, Math.min(900 + reply.length * 12, 3200));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  const toggleAnnotation = (idx: number) => {
    setAnnotated(prev => {
      const next = { ...prev };
      if (next[idx] === activeLabel) delete next[idx];
      else next[idx] = activeLabel;
      return next;
    });
  };

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Dashboard", id: "dashboard" },
    { label: "Process", id: "process" },
    { label: "Results", id: "testimonials" },
    { label: "Contact", id: "contact" },
  ];

  /* ── render ─────────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "Inter, sans-serif" }}>

      {/* ══ NAVBAR ══════════════════════════════════════════════════ */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#030712]/90 backdrop-blur-lg border-b border-white/5 shadow-xl shadow-black/40" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
              Neural<span className="text-cyan-400">Edge</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="text-sm text-slate-400 hover:text-white transition-colors duration-200 font-medium">
                {l.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => setChatOpen(true)} className="flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
              <Bot className="w-4 h-4" />
              Ask Apex AI
            </button>
            <button onClick={() => scrollTo("contact")} className="text-sm bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/20">
              Get Started
            </button>
          </div>

          <button className="md:hidden text-white p-1" onClick={() => setNavOpen(!navOpen)}>
            {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden bg-[#0d1117]/98 backdrop-blur-xl border-t border-white/5 px-6 py-5 flex flex-col gap-5">
            {navLinks.map(l => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="text-sm text-slate-300 hover:text-white transition-colors text-left font-medium">
                {l.label}
              </button>
            ))}
            <button onClick={() => { scrollTo("contact"); setNavOpen(false); }} className="text-sm bg-cyan-500 text-black font-bold px-5 py-2.5 rounded-xl w-fit">
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* ══ HERO ════════════════════════════════════════════════════ */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-[#030712]/40 to-[#030712]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-cyan-500/6 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full bg-violet-600/7 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-8 font-medium"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Enterprise Solutions
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Intelligence,
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
              Engineered.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Precision data annotation at scale. Business intelligence that moves markets. AI consulting that transforms enterprises. We build the intelligence layer of tomorrow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => scrollTo("services")}
              className="group px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setChatOpen(true)}
              className="group px-8 py-4 border border-white/15 hover:border-cyan-500/40 text-white rounded-xl text-sm transition-all duration-200 flex items-center gap-2 bg-white/5 hover:bg-cyan-500/8 backdrop-blur-sm font-medium"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              Talk to Apex AI
            </button>
          </motion.div>

          {/* Live stat ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{liveCount.toLocaleString()} annotations processed today</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
          >
            <span className="text-xs tracking-widest uppercase font-mono">Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* ══ STATS BAR ═══════════════════════════════════════════════ */}
      <section ref={statsRef} className="py-14 border-y border-border bg-card/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { val: `${counters.models}+`, label: "Models Deployed", icon: Cpu, col: "cyan" },
            { val: `${counters.accuracy}%`, label: "Annotation Accuracy", icon: Target, col: "violet" },
            { val: `${counters.clients}+`, label: "Enterprise Clients", icon: Award, col: "cyan" },
            { val: `${counters.datapoints}M+`, label: "Data Points Labeled", icon: Database, col: "violet" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-3 ${s.col === "cyan" ? "bg-cyan-500/10 text-cyan-400" : "bg-violet-500/10 text-violet-400"}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className={`text-3xl md:text-4xl font-black mb-1 ${s.col === "cyan" ? "text-cyan-400" : "text-violet-400"}`} style={{ fontFamily: "Outfit, sans-serif" }}>
                {s.val}
              </div>
              <div className="text-xs text-muted-foreground tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ SERVICES ════════════════════════════════════════════════ */}
      <section id="services" className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-6 font-medium">
            <Layers className="w-3.5 h-3.5" />
            Core Services
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">What We Build</h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Three interconnected disciplines covering the full spectrum of enterprise AI — from raw data to deployed intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Tag, col: "cyan",
              title: "Data Annotation",
              sub: "Precision at scale",
              desc: "Enterprise-grade labeling for computer vision, NLP, and multimodal AI. Our human-in-the-loop pipeline delivers 98.7% accuracy with full audit trails and active learning.",
              features: ["Bounding box & segmentation", "Named entity recognition", "Audio transcription", "Medical imaging", "Active learning loops"],
              border: "border-cyan-500/20 hover:border-cyan-500/50",
              glow: "from-cyan-500/15 to-cyan-500/5",
            },
            {
              icon: BarChart2, col: "violet",
              title: "Business Intelligence",
              sub: "Data → Decisions",
              desc: "Real-time dashboards, predictive models, and automated reporting pipelines that turn your data warehouse into a competitive advantage — delivered in 90 days.",
              features: ["Custom dashboard design", "Predictive analytics", "Real-time data pipelines", "KPI automation", "Executive reporting"],
              border: "border-violet-500/20 hover:border-violet-500/50",
              glow: "from-violet-500/15 to-violet-500/5",
              featured: true,
            },
            {
              icon: Brain, col: "emerald",
              title: "AI Consulting",
              sub: "Strategy & delivery",
              desc: "End-to-end AI strategy for enterprises — from readiness assessments and MLOps architecture to model deployment, responsible AI governance, and team upskilling.",
              features: ["AI readiness audit", "MLOps architecture", "Model fine-tuning", "Team training", "Responsible AI governance"],
              border: "border-emerald-500/20 hover:border-emerald-500/50",
              glow: "from-emerald-500/15 to-emerald-500/5",
            },
          ].map((svc, i) => {
            const accentClass = svc.col === "cyan" ? "text-cyan-400" : svc.col === "violet" ? "text-violet-400" : "text-emerald-400";
            const checkClass = svc.col === "cyan" ? "text-cyan-500" : svc.col === "violet" ? "text-violet-500" : "text-emerald-500";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`relative bg-card border rounded-2xl p-8 transition-all duration-300 group cursor-default ${svc.border} ${svc.featured ? "ring-1 ring-violet-500/30" : ""}`}
              >
                {svc.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-600 text-white text-xs font-bold rounded-full tracking-wide shadow-lg">
                    Most Popular
                  </div>
                )}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${svc.glow} mb-6`}>
                  <svc.icon className={`w-5 h-5 ${accentClass}`} />
                </div>
                <div className={`text-xs font-mono tracking-widest uppercase mb-2 ${accentClass} opacity-80`}>{svc.sub}</div>
                <h3 className="text-2xl font-black text-white mb-3">{svc.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{svc.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {svc.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <Check className={`w-4 h-4 flex-shrink-0 ${checkClass}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`flex items-center gap-1.5 text-sm font-semibold transition-all ${accentClass} hover:opacity-80`}>
                  Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* ── Annotation Playground ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 bg-card border border-border rounded-2xl p-8 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Demo
              </div>
              <h3 className="text-xl font-black text-white">Annotation Playground</h3>
              <p className="text-muted-foreground text-sm mt-1">Click cells to annotate. Select a label type below. This is what our annotation interface feels like.</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {LABELS.map(lb => (
                <button
                  key={lb}
                  onClick={() => setActiveLabel(lb)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeLabel === lb ? "text-black border-transparent" : "text-slate-400 border-white/10 hover:border-white/20"}`}
                  style={activeLabel === lb ? { background: LABEL_COLORS[lb], borderColor: LABEL_COLORS[lb] } : {}}
                >
                  {lb}
                </button>
              ))}
              <button
                onClick={() => setAnnotated({})}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/10 text-slate-500 hover:text-white hover:border-white/20 transition-all"
              >
                Clear
              </button>
            </div>
          </div>

          <div
            className="grid gap-1 rounded-xl overflow-hidden border border-white/8"
            style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)` }}
          >
            {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, idx) => {
              const label = annotated[idx];
              const bg = label ? LABEL_COLORS[label] : undefined;
              return (
                <button
                  key={idx}
                  onClick={() => toggleAnnotation(idx)}
                  className="aspect-video relative group transition-all duration-150 hover:opacity-90 focus:outline-none"
                  style={{ background: bg ? `${bg}30` : "rgba(255,255,255,0.03)", borderColor: bg || "transparent", borderWidth: bg ? 1 : 0 }}
                >
                  {label && (
                    <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold opacity-80" style={{ color: bg }}>
                      {label}
                    </span>
                  )}
                  {!label && (
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-30 text-white text-[9px]">+</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-4 text-xs font-mono text-muted-foreground">
            <span>{Object.keys(annotated).length} / {GRID_COLS * GRID_ROWS} cells annotated</span>
            <span style={{ color: LABEL_COLORS[activeLabel] }}>Active: {activeLabel}</span>
          </div>
        </motion.div>
      </section>

      {/* ══ BI DASHBOARD ════════════════════════════════════════════ */}
      <section id="dashboard" className="py-28 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-6 font-medium">
              <Activity className="w-3.5 h-3.5" />
              Live BI Demo
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Intelligence Dashboard</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A live preview of the analytics infrastructure we build. Interactive, real-time, and built for decisions.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
            {/* window chrome */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-[#0a0f1a]">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                <span className="text-slate-600 text-xs ml-3 font-mono">NeuralEdge Analytics  v3.2.1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-mono tracking-widest">LIVE</span>
              </div>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
              {[
                { label: "MRR", value: "$2.4M", change: "+18.2%", up: true },
                { label: "Model Accuracy", value: "98.7%", change: "+0.3%", up: true },
                { label: "Annotations / Day", value: "124K", change: "+31%", up: true },
                { label: "Avg Response Time", value: "38ms", change: "-12%", up: false },
              ].map((k, i) => (
                <div key={i} className="p-5 bg-[#0a0f1a]">
                  <div className="text-xs text-muted-foreground font-mono mb-1.5">{k.label}</div>
                  <div className="text-2xl font-black text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>{k.value}</div>
                  <div className={`text-xs font-mono ${k.up ? "text-emerald-400" : "text-cyan-400"}`}>{k.change} vs last period</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="p-6">
              <div className="flex items-center gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit">
                {(["revenue", "models", "pipeline"] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setDashTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${dashTab === tab ? "bg-cyan-500 text-black shadow" : "text-slate-400 hover:text-white"}`}
                  >
                    {tab === "revenue" ? "Revenue" : tab === "models" ? "Model Perf" : "Data Pipeline"}
                  </button>
                ))}
              </div>

              <div className="h-72">
                {dashTab === "revenue" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                      <defs>
                        <linearGradient id="gCyan" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.35} />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gViolet" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                      <YAxis stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                      <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#f1f5f9", fontSize: 12 }} />
                      <Area type="monotone" dataKey="actual" stroke="#06b6d4" fill="url(#gCyan)" strokeWidth={2.5} name="Actual Revenue ($K)" />
                      <Area type="monotone" dataKey="projected" stroke="#8b5cf6" fill="url(#gViolet)" strokeWidth={2} strokeDasharray="5 4" name="Projected ($K)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
                {dashTab === "models" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={modelData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                      <YAxis stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} domain={[88, 100]} />
                      <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#f1f5f9", fontSize: 12 }} />
                      <Bar dataKey="accuracy" fill="#8b5cf6" radius={[5, 5, 0, 0]} name="Accuracy %" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
                {dashTab === "pipeline" && (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={pipelineData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="stage" stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                      <YAxis stroke="#334155" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "JetBrains Mono" }} />
                      <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#f1f5f9", fontSize: 12 }} />
                      <Line type="monotone" dataKey="throughput" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: "#06b6d4", r: 5, strokeWidth: 0 }} name="Throughput" />
                      <Line type="monotone" dataKey="errors" stroke="#f87171" strokeWidth={2} dot={{ fill: "#f87171", r: 4, strokeWidth: 0 }} name="Errors" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROCESS ═════════════════════════════════════════════════ */}
      <section id="process" className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm mb-6 font-medium">
            <Zap className="w-3.5 h-3.5" />
            How We Work
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Discovery to Deployment</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Our proven 4-phase delivery model gets you from data chaos to deployed AI in 90 days or less.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-[3.25rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-cyan-500/40 via-violet-500/40 to-emerald-500/40" />

          {[
            { step: "01", title: "Discovery", desc: "Deep audit of your data infrastructure, AI readiness, and opportunity map. We identify the highest-ROI use cases.", icon: Eye, col: "cyan" },
            { step: "02", title: "Data Pipeline", desc: "We build your annotation and cleaning pipeline, structuring raw data for model training at enterprise scale.", icon: Database, col: "violet" },
            { step: "03", title: "Model Development", desc: "Fine-tuning, prompt engineering, and custom model development against your validated, labeled datasets.", icon: Brain, col: "cyan" },
            { step: "04", title: "Deploy & Scale", desc: "Production deployment with MLOps, real-time monitoring dashboards, and ongoing model performance management.", icon: TrendingUp, col: "emerald" },
          ].map((ph, i) => {
            const ringClass = ph.col === "cyan" ? "border-cyan-500/50 bg-cyan-500/8" : ph.col === "violet" ? "border-violet-500/50 bg-violet-500/8" : "border-emerald-500/50 bg-emerald-500/8";
            const iconClass = ph.col === "cyan" ? "text-cyan-400" : ph.col === "violet" ? "text-violet-400" : "text-emerald-400";
            const badgeClass = ph.col === "cyan" ? "bg-cyan-500 text-black" : ph.col === "violet" ? "bg-violet-500 text-white" : "bg-emerald-500 text-black";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className={`relative z-10 inline-flex items-center justify-center w-[6.5rem] h-[6.5rem] rounded-full border-2 mb-6 ${ringClass}`}>
                  <ph.icon className={`w-7 h-7 ${iconClass}`} />
                  <div className={`absolute -top-2 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-black ${badgeClass}`}>
                    {ph.step}
                  </div>
                </div>
                <h3 className="text-xl font-black text-white mb-2">{ph.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{ph.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ══ TECH STACK MARQUEE ═══════════════════════════════════════ */}
      <div className="py-10 border-y border-border bg-card/30 overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 items-center whitespace-nowrap">
          {["TensorFlow", "PyTorch", "OpenAI API", "Anthropic Claude", "Hugging Face", "Apache Spark", "Snowflake", "dbt", "Kubernetes", "AWS SageMaker", "Google Vertex AI", "Azure ML",
            "TensorFlow", "PyTorch", "OpenAI API", "Anthropic Claude", "Hugging Face", "Apache Spark", "Snowflake", "dbt", "Kubernetes", "AWS SageMaker", "Google Vertex AI", "Azure ML",
          ].map((name, i) => (
            <span key={i} className="text-slate-600 text-sm font-semibold tracking-wide flex-shrink-0 font-mono">{name}</span>
          ))}
        </div>
        <style>{`
          @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        `}</style>
      </div>

      {/* ══ TESTIMONIALS ════════════════════════════════════════════ */}
      <section id="testimonials" className="py-28 bg-card/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-sm mb-6 font-medium">
              <Star className="w-3.5 h-3.5" />
              Client Results
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Proven at Scale</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Real outcomes from real enterprises who made AI their competitive edge.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "NeuralEdge cut our model training time in half by delivering the cleanest annotation pipeline I have ever seen. Their accuracy rates are genuinely world-class.",
                name: "Sarah Chen", title: "VP of Data Science, HealthNet AI", metric: "62% faster training",
              },
              {
                quote: "The BI dashboard they built replaced four different tools. Real-time, beautiful, and our executives actually use it. ROI was clear within six weeks of launch.",
                name: "Marcus Rivera", title: "CTO, RetailFlow Inc.", metric: "$4.2M saved in Q1",
              },
              {
                quote: "Their AI consulting team helped us go from a vague 'we want AI' mandate to three production models in under 90 days. Absolutely exceptional execution and delivery.",
                name: "Priya Nair", title: "Chief Innovation Officer, Apex Bank", metric: "3 models in 90 days",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-white/15 transition-colors"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-7">"{t.quote}"</p>
                <div className="flex items-center justify-between pt-5 border-t border-border">
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{t.title}</div>
                  </div>
                  <div className="px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-300 text-xs font-mono font-semibold">
                    {t.metric}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA / CONTACT ═══════════════════════════════════════════ */}
      <section id="contact" className="py-28 max-w-7xl mx-auto px-6">
        <div className="relative bg-gradient-to-br from-cyan-500/10 via-[#0d1117] to-violet-500/10 border border-white/8 rounded-3xl p-12 md:p-20 text-center overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-cyan-500/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(6,182,212,0.08),transparent_60%)]" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-8 font-medium">
                <Network className="w-3.5 h-3.5" />
                Start Building
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-5" style={{ fontFamily: "Outfit, sans-serif" }}>
                Ready to build
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  your AI layer?
                </span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg leading-relaxed">
                A 30-minute discovery call. No commitment, no pitch deck. Just an honest conversation about where AI can move the needle for your business.
              </p>

              {booked ? (
                <div className="inline-flex items-center gap-3 px-6 py-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-emerald-300 font-semibold">
                  <Check className="w-5 h-5" />
                  We got it! A solutions architect will reach out within 2 hours.
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    placeholder="your@company.com"
                    className="flex-1 px-4 py-3.5 bg-white/5 border border-white/12 rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                    onKeyDown={e => e.key === "Enter" && emailInput && setBooked(true)}
                  />
                  <button
                    onClick={() => emailInput && setBooked(true)}
                    className="px-6 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl text-sm transition-all shadow-lg shadow-cyan-500/20 whitespace-nowrap"
                  >
                    Book a Call
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-muted-foreground">
                {["No commitment required", "Response in under 2 hours", "Senior engineers only"].map((item, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-cyan-500" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══════════════════════════════════════════════════ */}
      <footer className="border-t border-border bg-[#030712]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-extrabold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>
                  Neural<span className="text-cyan-400">Edge</span>
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                The intelligence layer for enterprises building with AI. Data annotation, BI analytics, and consulting at scale.
              </p>
              <div className="flex items-center gap-2.5 mt-6">
                {[Github, Linkedin, Globe].map((Icon, i) => (
                  <button key={i} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-500 hover:text-white transition-all">
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>

            {[
              { title: "Services", links: ["Data Annotation", "Business Intelligence", "AI Consulting", "MLOps", "Data Engineering"] },
              { title: "Company", links: ["About Us", "Case Studies", "Blog", "Careers", "Press"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Security", "Compliance", "DPA"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-bold text-sm mb-5 tracking-wide">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-muted-foreground hover:text-slate-200 text-sm transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-muted-foreground text-sm font-mono">© 2025 NeuralEdge AI, Inc. All rights reserved.</div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> hello@neuraledge.ai</div>
              <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> San Francisco, CA</div>
            </div>
          </div>
        </div>
      </footer>

      {/* ══ AI CHAT WIDGET ═══════════════════════════════════════════ */}
      <button
        onClick={() => setChatOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-full shadow-2xl shadow-cyan-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        aria-label="Open AI chat"
      >
        {chatOpen ? <X className="w-5 h-5 text-white" /> : <MessageSquare className="w-5 h-5 text-white" />}
        {!chatOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-background animate-pulse" />
        )}
      </button>

      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 right-6 z-50 w-[22rem] md:w-[26rem] bg-card border border-border rounded-2xl shadow-2xl shadow-black/60 overflow-hidden flex flex-col"
          style={{ maxHeight: "min(600px, calc(100vh - 8rem))" }}
        >
          {/* header */}
          <div className="px-5 py-4 bg-gradient-to-r from-cyan-500/12 to-violet-500/12 border-b border-border flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center shadow-lg">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">Apex AI</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online · NeuralEdge Assistant
              </div>
            </div>
          </div>

          {/* messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.08) transparent" }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${m.role === "user" ? "bg-cyan-500/20" : "bg-violet-500/20"}`}>
                  {m.role === "user"
                    ? <User className="w-3.5 h-3.5 text-cyan-400" />
                    : <Bot className="w-3.5 h-3.5 text-violet-400" />}
                </div>
                <div className={`max-w-[78%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed ${m.role === "user" ? "bg-cyan-500 text-black font-medium" : "bg-white/5 text-slate-300 border border-white/8"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5 text-violet-400" />
                </div>
                <div className="px-3.5 py-3 rounded-xl bg-white/5 border border-white/8 flex items-center gap-1.5">
                  {[0, 150, 300].map(d => (
                    <div key={d} className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* suggested prompts — shown only at start */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex gap-2 flex-wrap flex-shrink-0">
              {["Data annotation pricing", "BI dashboard demo", "AI consulting roadmap"].map(p => (
                <button
                  key={p}
                  onClick={() => setChatInput(p)}
                  className="px-2.5 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-white hover:border-white/25 transition-all font-medium"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* input */}
          <div className="px-4 py-3 border-t border-border flex gap-2 flex-shrink-0 bg-card">
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendChat()}
              placeholder="Ask about our services..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <button
              onClick={sendChat}
              disabled={!chatInput.trim() || typing}
              className="w-10 h-10 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-lg shadow-cyan-500/20"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
