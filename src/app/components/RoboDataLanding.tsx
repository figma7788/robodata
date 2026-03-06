import { useState, useEffect, useRef, useMemo } from "react";
import { motion, useInView } from "motion/react";
import {
  Bot,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  Puzzle,
  Target,
  Cpu,
  Zap,
  Radio,
  Menu,
  X,
  Coins,
  Users,
  Flame,
  Landmark,
  Check,
  Circle,
  Sun,
  Moon,
  Wallet,
} from "lucide-react";
import { T, PX, FS, useTheme, pixelShadowHover } from "./shared-theme";
import { useNavigate, useLocation } from "react-router";

/* ───────────────── CRT Scanline Overlay ───────────────── */
export function CRTScanlines() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[100]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 3px)",
        backgroundSize: "100% 3px",
      }}
    />
  );
}

/* ─── Theme Toggle Button ─── */
function ThemeToggleButton() {
  const { mode, toggle } = useTheme();
  return (
    <motion.button
      onClick={toggle}
      className="flex items-center justify-center h-full px-[16px] border-l cursor-pointer"
      style={{ borderColor: T.border, color: T.textMuted }}
      whileHover={{ backgroundColor: T.surfaceHover, color: T.accent }}
      title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mode === "dark" ? <Sun className="size-[14px]" /> : <Moon className="size-[14px]" />}
    </motion.button>
  );
}

function MobileThemeToggle() {
  const { mode, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className={`${PX} text-[9px] cursor-pointer text-left py-[14px] px-[24px] flex items-center gap-[10px] w-full border-b`}
      style={{ borderColor: T.border, color: T.textMuted }}
    >
      {mode === "dark" ? <Sun className="size-[12px]" /> : <Moon className="size-[12px]" />}
      {mode === "dark" ? "LIGHT MODE" : "DARK MODE"}
    </button>
  );
}

/* ───────────────── Grid Background ───────────────── */
function GridBg({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`relative ${className}`} style={style}>
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(${T.border} 1px, transparent 1px),
            linear-gradient(90deg, ${T.border} 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      {children}
    </div>
  );
}

/* ───────────────── Floating Pixel Blocks ───────────────── */
function FloatingPixels() {
  const pixels = useMemo(
    () => [
      // Left edge cluster
      { x: "2%", y: "10%", size: 10, color: T.accent, delay: 0 },
      { x: "5%", y: "18%", size: 6, color: T.slate, delay: 0.4 },
      { x: "3%", y: "30%", size: 14, color: T.rust, delay: 1.0 },
      { x: "7%", y: "45%", size: 8, color: T.accent, delay: 0.6 },
      { x: "4%", y: "60%", size: 12, color: T.moss, delay: 1.8 },
      { x: "6%", y: "75%", size: 6, color: T.amber, delay: 0.3 },
      { x: "10%", y: "55%", size: 10, color: T.slate, delay: 2.2 },
      { x: "12%", y: "25%", size: 8, color: T.accent, delay: 1.4 },
      { x: "9%", y: "85%", size: 6, color: T.rust, delay: 0.9 },
      // Right edge cluster
      { x: "93%", y: "12%", size: 12, color: T.slate, delay: 0.8 },
      { x: "96%", y: "25%", size: 8, color: T.accent, delay: 0.2 },
      { x: "90%", y: "40%", size: 14, color: T.amber, delay: 1.5 },
      { x: "94%", y: "55%", size: 6, color: T.rust, delay: 0.5 },
      { x: "88%", y: "68%", size: 10, color: T.accent, delay: 1.1 },
      { x: "92%", y: "80%", size: 8, color: T.moss, delay: 2.0 },
      { x: "86%", y: "20%", size: 6, color: T.slate, delay: 1.7 },
      { x: "95%", y: "90%", size: 10, color: T.accent, delay: 0.7 },
      { x: "89%", y: "48%", size: 8, color: T.amber, delay: 1.3 },
      // Top scatter
      { x: "20%", y: "5%", size: 6, color: T.accent, delay: 0.1 },
      { x: "30%", y: "8%", size: 8, color: T.rust, delay: 1.6 },
      { x: "45%", y: "4%", size: 10, color: T.slate, delay: 0.9 },
      { x: "65%", y: "6%", size: 6, color: T.amber, delay: 2.1 },
      { x: "78%", y: "9%", size: 8, color: T.accent, delay: 0.4 },
      // Bottom scatter
      { x: "18%", y: "88%", size: 8, color: T.moss, delay: 1.2 },
      { x: "40%", y: "92%", size: 6, color: T.accent, delay: 0.6 },
      { x: "55%", y: "85%", size: 10, color: T.slate, delay: 1.9 },
      { x: "72%", y: "90%", size: 6, color: T.rust, delay: 0.3 },
      // Mid sparse
      { x: "25%", y: "35%", size: 4, color: T.accent, delay: 2.4 },
      { x: "75%", y: "30%", size: 4, color: T.amber, delay: 1.8 },
      { x: "22%", y: "70%", size: 4, color: T.slate, delay: 2.6 },
      { x: "80%", y: "75%", size: 4, color: T.accent, delay: 0.8 },
    ],
    []
  );

  return (
    <>
      {pixels.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.6, 0.3, 0.6],
            y: [0, -8, 0, 8, 0],
          }}
          transition={{
            duration: 6,
            delay: p.delay,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </>
  );
}

/* ───────────────── Animated Counter ───────────────── */
function AnimatedNumber({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {Number.isInteger(value) ? Math.round(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

/* ───────────────── Section Wrapper ───────────────── */
export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   Header — full-width, minimal
   ═══════════════════════════════════════════════ */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = ["Home", "Explorer", "Dashboard"];

  const routeMap: Record<string, string> = {
    Home: "/",
    Explorer: "/explorer",
    Dashboard: "/dashboard",
  };

  const sectionMap: Record<string, string> = {
    Home: "hero",
  };

  const isActive = (item: string) => {
    if (item === "Home") return location.pathname === "/";
    return location.pathname === routeMap[item];
  };

  const scrollTo = (item: string) => {
    if (item === "Explorer" || item === "Dashboard") {
      navigate(routeMap[item]);
      setMobileOpen(false);
      return;
    }
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const id = sectionMap[item];
        if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const id = sectionMap[item];
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      className={`sticky top-0 z-50 border-b transition-all ${
        scrolled ? "backdrop-blur-md" : ""
      }`}
      style={{ borderColor: T.border, backgroundColor: T.bg }}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center h-[56px]">
        {/* Logo */}
        <div
          className="flex items-center gap-[8px] px-[24px] md:px-[32px] h-full border-r shrink-0"
          style={{ borderColor: T.border }}
        >
          <Bot className="size-[16px]" style={{ color: T.accent }} />
          <p className={`${PX} text-[14px] tracking-wider`} style={{ color: T.text }}>
            ROBO-DATA
          </p>
        </div>

        {/* Desktop Nav — flush cells */}
        <div className="hidden md:flex items-center h-full flex-1">
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => scrollTo(item)}
              className={`${PX} ${FS.xs} px-[20px] h-full border-r cursor-pointer transition-colors`}
              style={{ borderColor: T.border, color: isActive(item) ? T.accent : T.textMuted }}
              whileHover={{
                color: T.text,
                backgroundColor: T.surfaceHover,
              }}
            >
              {item.toUpperCase()}
            </motion.button>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1 md:hidden" />

        {/* Right CTA */}
        <motion.button
          className={`hidden md:flex items-center gap-[6px] ${PX} ${FS.base} px-[24px] h-full cursor-pointer border-l`}
          style={{ borderColor: T.border, color: T.accent }}
          whileHover={{ backgroundColor: T.accentDim }}
        >
          <Wallet className="size-[10px]" />
          CONNECT WALLET
        </motion.button>

        {/* Theme toggle */}
        <ThemeToggleButton />

        {/* Mobile toggle */}
        <button
          className="md:hidden cursor-pointer px-[20px]"
          style={{ color: T.text }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="size-[18px]" />
          ) : (
            <Menu className="size-[18px]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          className="md:hidden border-t"
          style={{ borderColor: T.border, backgroundColor: T.bg }}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`${PX} ${FS.sm} cursor-pointer text-left py-[14px] px-[24px] block w-full border-b`}
              style={{ borderColor: T.border, color: isActive(item) ? T.accent : T.textMuted }}
            >
              {item.toUpperCase()}
            </button>
          ))}
          <MobileThemeToggle />
        </motion.div>
      )}
    </motion.header>
  );
}

/* ═══════════════════════════════════════════════
   Announcement Banner — full-width accent strip
   ═══════════════════════════════════════════════ */
function AnnouncementBanner() {
  return (
    <motion.div
      className="flex items-center justify-center py-[10px] border-b"
      style={{ backgroundColor: T.accent, borderColor: T.accent }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <p className={`${PX} ${FS.xxs} md:${FS.xs} tracking-wide`} style={{ color: T.bg }}>
        ▸ Robo-Data devnet is live — Start building the robot data economy
      </p>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   Hero — full-bleed, Walrus-style edge-to-edge
   ═══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <GridBg
      className="relative overflow-hidden border-b"
      style={{ borderColor: T.border }}
    >
      <div id="hero" className="absolute -top-[56px]" />
      <FloatingPixels />

      {/* Main hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[380px] md:min-h-[480px] px-[24px] md:px-[36px] pt-[48px] md:pt-[72px] pb-[40px] md:pb-[56px]">
        {/* Subtitle tag line */}
        <motion.div
          className="flex items-center gap-[8px] mb-[24px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.span
            className="inline-block size-[6px]"
            style={{ backgroundColor: T.accent }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <p
            className={`${PX} ${FS.xxs} tracking-[0.15em]`}
            style={{ color: T.textMuted }}
          >
            EAI × DePIN × RWA — Building the Robot Data Economy
          </p>
        </motion.div>

        {/* Title */}
        <motion.h1
          className={`${PX} text-[26px] md:text-[48px] lg:text-[60px] leading-[1.3] md:leading-[1.15] tracking-wide mb-[20px]`}
          style={{ color: T.text }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          EVERY ROBOT IS
          <br />
          A DATA{" "}
          <motion.span
            style={{ color: T.accent }}
            animate={{
              textShadow: [
                `0 0 0px ${T.accent}`,
                `0 0 16px ${T.accent}`,
                `0 0 0px ${T.accent}`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ASSET
          </motion.span>
        </motion.h1>

        {/* Description */}
        <motion.p
          className={`${PX} ${FS.xxs} md:${FS.xs} leading-[2.2] mb-[32px] max-w-[640px]`}
          style={{ color: T.textMuted }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          The open marketplace where robot owners register on-chain,
          <br className="hidden md:block" />
          operators generate data through teleoperation, and consumers
          <br className="hidden md:block" />
          acquire training datasets.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex items-center gap-[1px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className={`${PX} ${FS.xs} px-[20px] py-[14px] cursor-pointer flex items-center gap-[8px]`}
            style={{ backgroundColor: T.accent, color: T.bg }}
            whileHover={{ opacity: 0.9 }}
            whileTap={{ scale: 0.97 }}
          >
            View Our Robots
            <ArrowRight className="size-[10px]" />
          </motion.button>
          <motion.button
            className={`${PX} ${FS.xs} px-[20px] py-[14px] cursor-pointer flex items-center gap-[8px] border`}
            style={{ borderColor: T.border, color: T.text }}
            whileHover={{ backgroundColor: T.surfaceHover }}
            whileTap={{ scale: 0.97 }}
          >
            Read the Problem
            <span style={{ color: T.textMuted }}>↓</span>
          </motion.button>
        </motion.div>
      </div>
    </GridBg>
  );
}

/* ═══════════════════════════════════════════════
   Full-width Stats Strip — Walrus-style data bar
   ═════════════��═════════════════════════════════ */
function StatsStrip() {
  const stats = [
    { value: 4, suffix: "", label: "Robots On-chain", color: T.accent },
    { value: 2.1, suffix: " TB", label: "Data Recorded", color: T.slate },
    { value: 23, suffix: "", label: "On-chain Records", color: T.amber },
    { value: 99.2, suffix: "%", label: "Uptime", color: T.moss },
  ];

  return (
    <div
      className="grid grid-cols-2 md:grid-cols-4 border-b"
      style={{ borderColor: T.border }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          className={`px-[24px] md:px-[32px] py-[24px] md:py-[28px] cursor-default relative ${
            i < stats.length - 1 ? "border-r" : ""
          } ${i < 2 ? "border-b md:border-b-0" : ""}`}
          style={{ borderColor: T.border, backgroundColor: T.surface }}
          whileHover={{ backgroundColor: T.surfaceHover }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ backgroundColor: stat.color }}
          />
          <p
            className={`${PX} text-[26px] md:text-[32px] mb-[8px]`}
            style={{ color: T.text }}
          >
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
          </p>
          <p
            className={`${PX} ${FS.sm} md:${FS.base}`}
            style={{ color: T.textMuted }}
          >
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Section Label — thin full-width label bar
   ═══════════════════════════════════════════════ */
function SectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      className="flex items-center gap-[12px] px-[24px] md:px-[36px] py-[14px] border-b"
      style={{ borderColor: T.border, backgroundColor: T.surface }}
    >
      <span
        className={`${PX} ${FS.sm} px-[6px] py-[2px]`}
        style={{ backgroundColor: T.accentDim, color: T.accent }}
      >
        {number}
      </span>
      <p
        className={`${PX} ${FS.sm} tracking-[0.2em]`}
        style={{ color: T.textMuted }}
      >
        {label}
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Problem Section — flush tiled cards
   ═══════════════════════════════════════════════ */
function ProblemsSection() {
  const problems = [
    {
      icon: <AlertTriangle className="size-[14px]" style={{ color: T.rust }} />,
      color: T.rust,
      title: "Data Scarcity Wall",
      subtitle: "数据量级远小于 LLM",
      description:
        "Robots lack diverse, real-world data for training. Existing datasets are small and domain-specific.",
    },
    {
      icon: <Puzzle className="size-[14px]" style={{ color: T.slate }} />,
      color: T.slate,
      title: "Data Island Effect",
      subtitle: "数据孤岛，无法共享激励",
      description:
        "Data silos prevent cross-platform sharing. Each lab hoards its own limited dataset.",
    },
    {
      icon: <Target className="size-[14px]" style={{ color: T.accent }} />,
      color: T.accent,
      title: "Sim-to-Real Gap",
      subtitle: "仿真不够，真机才是硬通货",
      description:
        "Simulation data fails in real deployment. Models trained on synthetic data struggle physically.",
    },
  ];

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S2" label="PROBLEM" />

      {/* Section heading area */}
      <div
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <h2
            className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
            style={{ color: T.text }}
          >
            Embodied AI Is{" "}
            <span style={{ color: T.rust }}>Starving</span> for Data
          </h2>
        </FadeIn>
      </div>

      {/* Flush problem cards */}
      <div className="flex flex-col md:flex-row">
        {problems.map((p, i) => (
          <FadeIn
            key={i}
            delay={i * 0.1}
            className={`flex-1 ${
              i < problems.length - 1
                ? "border-b md:border-b-0 md:border-r"
                : ""
            }`}
          >
            <motion.div
              className="p-[28px] md:p-[36px] cursor-default h-full relative"
              style={{ borderColor: T.border }}
              whileHover={{ backgroundColor: T.surfaceHover, ...pixelShadowHover(p.color) }}
            >
              {/* Accent top line */}
              <div
                className="absolute top-0 left-0 w-[40px] h-[2px]"
                style={{ backgroundColor: p.color }}
              />
              <div className="flex items-center gap-[10px] mb-[12px]">
                <div
                  className="size-[28px] flex items-center justify-center"
                  style={{ backgroundColor: `${p.color}12` }}
                >
                  {p.icon}
                </div>
                <p
                  className={`${PX} text-[9px] leading-[1.6]`}
                  style={{ color: T.text }}
                >
                  {p.title}
                </p>
              </div>
              <p
                className={`${PX} text-[9px] leading-[2] mb-[14px]`}
                style={{ color: T.textDim }}
              >
                {p.subtitle}
              </p>
              <p
                className={`${PX} text-[9px] md:text-[10px] leading-[2.4]`}
                style={{ color: T.textMuted }}
              >
                {p.description}
              </p>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Roles Section — Walrus-style tiled layout
   ═══════════════════════════════════════════════ */
function RolesSection() {
  const roles = [
    {
      tag: "OWNER",
      tagColor: T.accent,
      title: "Register & Earn",
      subtitle: "机器人上链，被动收益",
      description:
        "Onboard your robot, stake tokens, and earn passive income from data generation.",
      icon: <Cpu className="size-[14px]" style={{ color: T.accent }} />,
    },
    {
      tag: "OPERATOR",
      tagColor: T.slate,
      title: "Operate & Produce",
      subtitle: "远程产数据，赚 session 获 token",
      description:
        "Teleoperate robots remotely and generate high-value real-world training data.",
      icon: <Radio className="size-[14px]" style={{ color: T.slate }} />,
    },
    {
      tag: "CONSUMER",
      tagColor: T.amber,
      title: "Discover & Acquire",
      subtitle: "浏览购买验证数据集",
      description:
        "Browse marketplace datasets and purchase verified training data on-chain.",
      icon: <Zap className="size-[14px]" style={{ color: T.amber }} />,
    },
  ];

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S3" label="HOW IT WORKS" />

      <div
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <h2
            className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
            style={{ color: T.text }}
          >
            Three Roles,{" "}
            <span style={{ color: T.accent }}>One</span> Economy
          </h2>
        </FadeIn>
      </div>

      {/* Flush role cards with large numbers */}
      <div className="flex flex-col md:flex-row">
        {roles.map((role, i) => (
          <FadeIn
            key={i}
            delay={i * 0.1}
            className={`flex-1 ${
              i < roles.length - 1
                ? "border-b md:border-b-0 md:border-r"
                : ""
            }`}
          >
            <motion.div
              className="p-[28px] md:p-[36px] cursor-default h-full relative overflow-hidden"
              style={{ borderColor: T.border }}
              whileHover={{ backgroundColor: T.surfaceHover, ...pixelShadowHover(role.tagColor) }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ backgroundColor: role.tagColor }}
              />

              {/* Large number */}
              <p
                className={`${PX} text-[36px] md:text-[44px] mb-[20px]`}
                style={{ color: T.text }}
              >
                0{i + 1}
              </p>

              {/* Tag */}
              <span
                className={`${PX} text-[9px] px-[8px] py-[3px] inline-block mb-[16px]`}
                style={{
                  backgroundColor: `${role.tagColor}15`,
                  color: role.tagColor,
                  border: `1px solid ${role.tagColor}30`,
                }}
              >
                {role.tag}
              </span>

              <p
                className={`${PX} text-[13px] md:text-[14px] mb-[10px] leading-[1.8]`}
                style={{ color: T.text }}
              >
                {role.title}
              </p>
              <p
                className={`${PX} text-[9px] leading-[2] mb-[14px]`}
                style={{ color: T.textDim }}
              >
                {role.subtitle}
              </p>
              <p
                className={`${PX} text-[9px] md:text-[10px] leading-[2.4]`}
                style={{ color: T.textMuted }}
              >
                {role.description}
              </p>
            </motion.div>
          </FadeIn>
        ))}
      </div>

      {/* Bottom note */}
      <div
        className="px-[24px] md:px-[36px] py-[16px] border-t text-center"
        style={{ borderColor: T.border }}
      >
        <p
          className={`${PX} text-[9px] tracking-wide`}
          style={{ color: T.textDim }}
        >
          Currently running with first-party robots. Third-party access opening soon.
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Live Network — full-width stats with grid bg
   ═══════════════════════════════════════════════ */
function LiveNetworkSection() {
  return (
    <div id="network" className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S4" label="NETWORK STATS" />

      <GridBg
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <h2
            className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
            style={{ color: T.text }}
          >
            Live Network Data
          </h2>
          <p
            className={`${PX} ${FS.xxs} leading-[2]`}
            style={{ color: T.textMuted }}
          >
            Real-time protocol metrics from the devnet
          </p>
        </FadeIn>
      </GridBg>

      <StatsStrip />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Progress Bar
   ═══════════════════════════════════════════════ */
function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div
      className="h-[3px] flex-1 overflow-hidden"
      style={{ backgroundColor: `${color}10` }}
    >
      <motion.div
        className="h-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Robot Card — compact, no rounded corners
   ═══════════════════════════════════════════════ */
function RobotCard({
  name,
  type,
  rbdId,
  status,
  statusColor,
  datasets,
  data,
  uptime,
  barData,
  skillTags,
  dataTags,
}: {
  name: string;
  type: string;
  rbdId: string;
  status: string;
  statusColor: string;
  datasets: number;
  data: string;
  uptime: string;
  barData: { label: string; value: number; suffix?: string }[];
  skillTags: string[];
  dataTags: { label: string; color: string }[];
}) {
  return (
    <motion.div
      className="cursor-default h-full relative overflow-hidden"
      whileHover={{ backgroundColor: T.surfaceHover, ...pixelShadowHover(statusColor) }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ backgroundColor: statusColor }}
      />

      <div className="p-[24px] md:p-[28px]">
        {/* Header */}
        <div className="flex items-start justify-between mb-[6px]">
          <div className="flex items-center gap-[10px]">
            <div
              className="size-[28px] flex items-center justify-center"
              style={{ backgroundColor: `${statusColor}12` }}
            >
              <Bot className="size-[13px]" style={{ color: statusColor }} />
            </div>
            <div>
              <p className={`${PX} text-[11px] leading-[1.6]`} style={{ color: T.text }}>
                {name}
              </p>
              <p
                className={`${PX} text-[8px] mt-[2px]`}
                style={{ color: T.textMuted }}
              >
                {type} · <span style={{ color: T.textDim }}>{rbdId}</span>
              </p>
            </div>
          </div>
          <span
            className={`flex items-center gap-[4px] ${PX} text-[8px] px-[8px] py-[4px]`}
            style={{
              color: statusColor,
              backgroundColor: `${statusColor}10`,
            }}
          >
            <motion.span
              className="inline-block size-[4px]"
              style={{ backgroundColor: statusColor }}
              animate={
                status === "Online"
                  ? { opacity: [1, 0.3, 1] }
                  : {}
              }
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            {status}
          </span>
        </div>

        {/* Divider */}
        <div
          className="h-[1px] my-[14px]"
          style={{ backgroundColor: T.border }}
        />

        {/* Stats — full-width 3-tile strip */}
        <div
          className="grid grid-cols-3 mb-[1px]"
          style={{ border: `1px solid ${T.border}` }}
        >
          {[
            { val: String(datasets), lab: "Datasets" },
            { val: data, lab: "Data" },
            { val: uptime, lab: "Uptime" },
          ].map((s, i) => (
            <div
              key={i}
              className={`flex flex-col items-center py-[12px] ${
                i < 2 ? "border-r" : ""
              }`}
              style={{ borderColor: T.border }}
            >
              <p className={`${PX} text-[14px]`} style={{ color: T.text }}>{s.val}</p>
              <p
                className={`${PX} text-[7px] mt-[3px]`}
                style={{ color: T.textMuted }}
              >
                {s.lab}
              </p>
            </div>
          ))}
        </div>

        {/* Progress bars — full-width horizontal strip */}
        <div
          className="grid grid-cols-4 mb-[16px]"
          style={{ border: `1px solid ${T.border}`, borderTop: "none" }}
        >
          {barData.map((bar, i) => (
            <div
              key={i}
              className={`flex flex-col items-center gap-[5px] py-[10px] px-[8px] ${
                i < barData.length - 1 ? "border-r" : ""
              }`}
              style={{ borderColor: T.border }}
            >
              <p
                className={`${PX} text-[7px]`}
                style={{ color: T.textDim }}
              >
                {bar.label}
              </p>
              <div className="w-full">
                <ProgressBar value={bar.value} color={bar.value > 0 ? T.textMuted : T.textDim} />
              </div>
              <p
                className={`${PX} text-[7px]`}
                style={{ color: T.textDim }}
              >
                {bar.suffix || `${bar.value}%`}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-[1px] mb-[14px]"
          style={{ backgroundColor: T.border }}
        />

        {/* Skill tags — plain outline */}
        <div className="flex flex-wrap gap-[4px] mb-[8px]">
          {skillTags.map((tag, i) => (
            <span
              key={i}
              className={`${PX} text-[7px] px-[6px] py-[3px]`}
              style={{
                color: T.textMuted,
                border: `1px solid ${T.border}`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Data tags — colored */}
        <div className="flex flex-wrap gap-[4px]">
          {dataTags.map((tag, i) => (
            <span
              key={i}
              className={`${PX} text-[7px] px-[6px] py-[3px]`}
              style={{
                color: tag.color,
                backgroundColor: `${tag.color}10`,
                border: `1px solid ${tag.color}20`,
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ActiveRobotsSection() {
  const robots = [
    {
      name: "Atlas-7 Manipulator",
      type: "Industrial Arm",
      rbdId: "RBD-0x7A3F",
      status: "Online",
      statusColor: T.accent,
      datasets: 6,
      data: "342GB",
      uptime: "99.8%",
      barData: [
        { label: "CPU", value: 67 },
        { label: "MEM", value: 45 },
        { label: "BAT", value: 92 },
        { label: "TEMP", value: 38, suffix: "38°C" },
      ],
      skillTags: ["6-DOF Manipulation", "Force Sensing", "Visual SLAM", "Precision Grasping"],
      dataTags: [
        { label: "Force-Torque", color: T.rust },
        { label: "RGB-D", color: T.slate },
        { label: "Joint Angles", color: T.amber },
      ],
    },
    {
      name: "NavBot Pro",
      type: "Mobile Navigator",
      rbdId: "RBD-0x2B5E",
      status: "Online",
      statusColor: T.accent,
      datasets: 3,
      data: "567GB",
      uptime: "98.5%",
      barData: [
        { label: "CPU", value: 34 },
        { label: "MEM", value: 62 },
        { label: "BAT", value: 78 },
        { label: "TEMP", value: 31, suffix: "31°C" },
      ],
      skillTags: ["LiDAR Navigation", "Obstacle Avoidance", "Path Planning"],
      dataTags: [
        { label: "LiDAR", color: T.accent },
        { label: "Odometry", color: T.rust },
        { label: "RGB", color: T.slate },
      ],
    },
    {
      name: "HumanoidX",
      type: "Humanoid Bipedal",
      rbdId: "RBD-0x5C1D",
      status: "Offline",
      statusColor: T.textMuted,
      datasets: 2,
      data: "890GB",
      uptime: "87.3%",
      barData: [
        { label: "CPU", value: 0 },
        { label: "MEM", value: 0 },
        { label: "BAT", value: 100 },
        { label: "TEMP", value: 22, suffix: "22°C" },
      ],
      skillTags: ["Bipedal Locomotion", "Dual-arm Manipulation", "Full-body Motion"],
      dataTags: [
        { label: "IMU", color: T.slate },
        { label: "Joint Angles", color: T.amber },
        { label: "Whole-body Motion", color: T.moss },
      ],
    },
    {
      name: "AgroSweep v2",
      type: "Agricultural Drone",
      rbdId: "RBD-0x9E4A",
      status: "Maintenance",
      statusColor: T.amber,
      datasets: 4,
      data: "1240GB",
      uptime: "72.1%",
      barData: [
        { label: "CPU", value: 0 },
        { label: "MEM", value: 0 },
        { label: "BAT", value: 100 },
        { label: "TEMP", value: 22, suffix: "22°C" },
      ],
      skillTags: ["Aerial Survey", "Crop Detection", "Terrain Mapping"],
      dataTags: [
        { label: "Multispectral", color: T.rust },
        { label: "GPS", color: T.accent },
        { label: "Flight Path", color: T.moss },
      ],
    },
  ];

  return (
    <div id="robots" className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S5" label="ROBOT SHOWCASE" />

      <div
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <h2
            className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
            style={{ color: T.text }}
          >
            Active on the{" "}
            <span style={{ color: T.accent }}>Network</span>
          </h2>
        </FadeIn>
      </div>

      {/* 2x2 Robot cards grid */}
      <FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {robots.map((robot, i) => (
            <div
              key={i}
              className={`${i % 2 === 0 ? "md:border-r" : ""} ${i < 2 ? "border-b" : ""}`}
              style={{ borderColor: T.border }}
            >
              <RobotCard {...robot} />
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Data Preview Section — dataset table
   ═══════════════════════════════════════════════ */
function DataPreviewSection() {
  const datasets = [
    {
      name: "Manipulation Dataset v3",
      sub: "Force-Torque + RGB-D",
      source: "Atlas-7 Manipulator",
      size: "24.3 GB",
    },
    {
      name: "Grasping Precision Set",
      sub: "Joint Angles + Force",
      source: "Atlas-7 Manipulator",
      size: "8.1 GB",
    },
    {
      name: "Urban Navigation Pack",
      sub: "LiDAR + Odometry",
      source: "NavBot Pro",
      size: "67.1 GB",
    },
    {
      name: "Bipedal Locomotion Set",
      sub: "IMU + Joint Angles",
      source: "HumanoidX",
      size: "15.8 GB",
    },
    {
      name: "Aerial Survey Bundle",
      sub: "Multispectral + GPS",
      source: "AgroSweep v2",
      size: "102 GB",
    },
  ];

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S6" label="DATA PREVIEW" />

      <div
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <h2
            className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
            style={{ color: T.text }}
          >
            Real Robot{" "}
            <span style={{ color: T.accent }}>Datasets</span>
          </h2>
        </FadeIn>
      </div>

      {/* Table */}
      <FadeIn>
        {/* Table header */}
        <div
          className="hidden md:grid md:grid-cols-[2fr_1.2fr_0.8fr_0.8fr] px-[24px] md:px-[36px] py-[12px] border-b"
          style={{ borderColor: T.border, backgroundColor: T.surface }}
        >
          <p className={`${PX} text-[8px] tracking-[0.15em]`} style={{ color: T.textDim }}>
            DATASET
          </p>
          <p className={`${PX} text-[8px] tracking-[0.15em]`} style={{ color: T.textDim }}>
            SOURCE
          </p>
          <p className={`${PX} text-[8px] tracking-[0.15em]`} style={{ color: T.textDim }}>
            SIZE
          </p>
          <p className={`${PX} text-[8px] tracking-[0.15em] text-right`} style={{ color: T.textDim }}>
            STATUS
          </p>
        </div>

        {/* Table rows */}
        {datasets.map((ds, i) => (
          <motion.div
            key={i}
            className={`grid grid-cols-1 md:grid-cols-[2fr_1.2fr_0.8fr_0.8fr] items-center px-[24px] md:px-[36px] py-[18px] ${
              i < datasets.length - 1 ? "border-b" : ""
            }`}
            style={{ borderColor: T.border }}
            whileHover={{ backgroundColor: T.surfaceHover }}
          >
            {/* Dataset name */}
            <div className="mb-[6px] md:mb-0">
              <p className={`${PX} text-[10px] leading-[1.8]`} style={{ color: T.text }}>
                {ds.name}
              </p>
              <p
                className={`${PX} text-[8px] mt-[2px]`}
                style={{ color: T.textDim }}
              >
                {ds.sub}
              </p>
            </div>

            {/* Source */}
            <p
              className={`${PX} text-[9px] mb-[4px] md:mb-0`}
              style={{ color: T.textMuted }}
            >
              {ds.source}
            </p>

            {/* Size */}
            <p
              className={`${PX} text-[9px] mb-[4px] md:mb-0`}
              style={{ color: T.textMuted }}
            >
              {ds.size}
            </p>

            {/* Status */}
            <div className="md:text-right">
              <span
                className={`${PX} text-[8px] px-[8px] py-[4px] inline-block`}
                style={{
                  color: T.amber,
                  backgroundColor: `color-mix(in srgb, ${T.amber} 6%, transparent)`,
                  border: `1px solid color-mix(in srgb, ${T.amber} 13%, transparent)`,
                }}
              >
                PREVIEW ONLY
              </span>
            </div>
          </motion.div>
        ))}
      </FadeIn>

      {/* Bottom note */}
      <div
        className="px-[24px] md:px-[36px] py-[16px] border-t text-center"
        style={{ borderColor: T.border }}
      >
        <p
          className={`${PX} text-[8px] tracking-wide`}
          style={{ color: T.textDim }}
        >
          Data marketplace opening soon.{" "}
          <motion.a
            href="#"
            style={{ color: T.accent }}
            whileHover={{ opacity: 0.8 }}
            className="cursor-pointer"
          >
            Contact Us
          </motion.a>
        </p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Tokenomics Section — The Data Flywheel
   ═══════════════════════════════════════════════ */
function TokenomicsSection() {
  const tokenRoles = [
    {
      icon: <Bot className="size-[14px]" style={{ color: T.accent }} />,
      title: "Robot Owners",
      desc: "Stake robots, earn tokens",
      color: T.accent,
    },
    {
      icon: <Users className="size-[14px]" style={{ color: T.slate }} />,
      title: "Operators",
      desc: "Earn per-session rewards",
      color: T.slate,
    },
    {
      icon: <Flame className="size-[14px]" style={{ color: T.rust }} />,
      title: "Consumers",
      desc: "Pay for data, fees burned",
      color: T.rust,
    },
    {
      icon: <Landmark className="size-[14px]" style={{ color: T.amber }} />,
      title: "Governance",
      desc: "Token holders vote",
      color: T.amber,
    },
  ];

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      {/* Section label with extra tag */}
      <div
        className="flex items-center gap-[12px] px-[24px] md:px-[36px] py-[14px] border-b"
        style={{ borderColor: T.border, backgroundColor: T.surface }}
      >
        <span
          className={`${PX} ${FS.sm} px-[6px] py-[2px]`}
          style={{ backgroundColor: T.accentDim, color: T.accent }}
        >
          S7
        </span>
        <p
          className={`${PX} ${FS.sm} tracking-[0.2em]`}
          style={{ color: T.textMuted }}
        >
          TOKENOMICS
        </p>
        <span
          className={`${PX} ${FS.xs} px-[6px] py-[2px]`}
          style={{
            backgroundColor: `color-mix(in srgb, ${T.rust} 8%, transparent)`,
            color: T.rust,
            border: `1px solid color-mix(in srgb, ${T.rust} 19%, transparent)`,
          }}
        >
          智能经济
        </span>
      </div>

      {/* Title with PLANNED MODEL tag */}
      <div
        className="px-[24px] md:px-[36px] py-[40px] md:py-[56px] border-b"
        style={{ borderColor: T.border }}
      >
        <FadeIn>
          <div className="flex items-center gap-[16px] flex-wrap">
            <h2
              className={`${PX} text-[18px] md:text-[28px] lg:text-[32px] leading-[1.4]`}
              style={{ color: T.text }}
            >
              The Data{" "}
              <span style={{ color: T.accent }}>Flywheel</span>
            </h2>
            <span
              className={`${PX} text-[8px] px-[8px] py-[4px]`}
              style={{
                border: `1px solid ${T.border}`,
                color: T.textMuted,
              }}
            >
              PLANNED MODEL
            </span>
          </div>
        </FadeIn>
      </div>

      {/* Content: diagram left, roles right */}
      <FadeIn>
        <div className="flex flex-col md:flex-row">
          {/* Left — $ROBO token flywheel diagram */}
          <div
            className="flex-1 flex items-center justify-center py-[48px] px-[24px] border-b md:border-b-0 md:border-r"
            style={{ borderColor: T.border }}
          >
            <div className="relative w-[240px] h-[240px]">
              {/* Outer orbit ring — slowly rotating dashes */}
              <motion.div
                className="absolute inset-[8px]"
                style={{
                  border: `1px dashed ${T.border}`,
                  borderRadius: "50%",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 60, ease: "linear", repeat: Infinity }}
              />
              {/* Inner orbit ring — counter-rotate */}
              <motion.div
                className="absolute inset-[28px]"
                style={{
                  border: `1px dashed ${T.border}`,
                  borderRadius: "50%",
                  opacity: 0.5,
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 45, ease: "linear", repeat: Infinity }}
              />

              {/* Orbiting energy particles */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute"
                  style={{
                    width: 3,
                    height: 3,
                    backgroundColor: [T.accent, T.rust, T.slate, T.amber, T.moss, T.accent][i],
                    left: "50%",
                    top: "50%",
                    marginLeft: -1.5,
                    marginTop: -1.5,
                  }}
                  animate={{
                    x: [
                      Math.cos((i * Math.PI) / 3) * 108,
                      Math.cos((i * Math.PI) / 3 + Math.PI / 2) * 108,
                      Math.cos((i * Math.PI) / 3 + Math.PI) * 108,
                      Math.cos((i * Math.PI) / 3 + (3 * Math.PI) / 2) * 108,
                      Math.cos((i * Math.PI) / 3 + 2 * Math.PI) * 108,
                    ],
                    y: [
                      Math.sin((i * Math.PI) / 3) * 108,
                      Math.sin((i * Math.PI) / 3 + Math.PI / 2) * 108,
                      Math.sin((i * Math.PI) / 3 + Math.PI) * 108,
                      Math.sin((i * Math.PI) / 3 + (3 * Math.PI) / 2) * 108,
                      Math.sin((i * Math.PI) / 3 + 2 * Math.PI) * 108,
                    ],
                    opacity: [0.3, 0.8, 0.3, 0.8, 0.3],
                  }}
                  transition={{ duration: 8, delay: i * 0.6, repeat: Infinity, ease: "linear" }}
                />
              ))}

              {/* Center circle — pulsing glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  className="absolute -inset-[6px]"
                  style={{ borderRadius: "50%", border: `1px solid ${T.accent}` }}
                  animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="w-[80px] h-[80px] flex items-center justify-center"
                  style={{ border: `1px solid ${T.border}`, borderRadius: "50%" }}
                  animate={{
                    borderColor: [T.border, T.accent, T.border],
                    boxShadow: [`0 0 0px transparent`, `0 0 20px color-mix(in srgb, ${T.accent} 19%, transparent)`, `0 0 0px transparent`],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.p
                    className={`${PX} text-[12px]`}
                    style={{ color: T.text }}
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    $ROBO
                  </motion.p>
                </motion.div>
              </div>

              {/* Directional arrow arcs between nodes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 240">
                <defs>
                  <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
                    <polygon points="0 0, 6 2, 0 4" fill={T.textDim} />
                  </marker>
                </defs>
                <motion.path d="M 138 22 A 100 100 0 0 1 220 100" fill="none" stroke={T.textDim} strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.6, 0.6] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatDelay: 4 }} />
                <motion.path d="M 218 140 A 100 100 0 0 1 160 228" fill="none" stroke={T.textDim} strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.6, 0.6] }} transition={{ duration: 2, delay: 2, repeat: Infinity, repeatDelay: 4 }} />
                <motion.path d="M 100 230 A 100 100 0 0 1 18 155" fill="none" stroke={T.textDim} strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.6, 0.6] }} transition={{ duration: 2, delay: 3.5, repeat: Infinity, repeatDelay: 4 }} />
                <motion.path d="M 22 105 A 100 100 0 0 1 100 18" fill="none" stroke={T.textDim} strokeWidth="1" strokeDasharray="4 4" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.6, 0.6] }} transition={{ duration: 2, delay: 5, repeat: Infinity, repeatDelay: 4 }} />
              </svg>

              {/* Orbiting node labels */}
              {[
                { label: "Robots", angle: -90, color: T.accent, icon: <Bot className="size-[12px]" style={{ color: T.accent }} /> },
                { label: "Buy", angle: 0, color: T.rust, icon: <Coins className="size-[12px]" style={{ color: T.rust }} /> },
                { label: "Data", angle: 120, color: T.slate, icon: <Cpu className="size-[12px]" style={{ color: T.slate }} /> },
                { label: "Ops", angle: 200, color: T.amber, icon: <Users className="size-[12px]" style={{ color: T.amber }} /> },
              ].map((node, i) => {
                const rad = (node.angle * Math.PI) / 180;
                const cx = 120 + Math.cos(rad) * 100;
                const cy = 120 + Math.sin(rad) * 100;
                return (
                  <motion.div
                    key={i}
                    className="absolute flex flex-col items-center gap-[3px]"
                    style={{ left: cx, top: cy, transform: "translate(-50%, -50%)" }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: [1, 1.1, 1] }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.8 + i * 0.2 },
                      scale: { duration: 3, delay: i * 0.8, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <motion.div
                      className="size-[32px] flex items-center justify-center"
                      style={{ backgroundColor: `${node.color}15`, border: `1px solid ${node.color}30` }}
                      animate={{
                        borderColor: [`${node.color}30`, `${node.color}60`, `${node.color}30`],
                        boxShadow: [`0 0 0px ${node.color}00`, `0 0 12px ${node.color}20`, `0 0 0px ${node.color}00`],
                      }}
                      transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                    >
                      {node.icon}
                    </motion.div>
                    <p className={`${PX} text-[7px]`} style={{ color: node.color }}>
                      {node.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right — token role descriptions */}
          <div className="flex-1 flex flex-col">
            {tokenRoles.map((role, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-[14px] px-[28px] md:px-[36px] py-[20px] ${
                  i < tokenRoles.length - 1 ? "border-b" : ""
                }`}
                style={{ borderColor: T.border }}
                whileHover={{ backgroundColor: T.surfaceHover }}
              >
                <div
                  className="size-[28px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${role.color}12` }}
                >
                  {role.icon}
                </div>
                <div>
                  <p className={`${PX} text-[10px] leading-[1.8]`} style={{ color: T.text }}>
                    {role.title}
                  </p>
                  <p
                    className={`${PX} text-[8px] mt-[2px]`}
                    style={{ color: T.textMuted }}
                  >
                    {role.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Roadmap Section
   ═══════════════════════════════════════════════ */
function RoadmapSection() {
  const phases = [
    {
      phase: "PHASE 1",
      status: "done" as const,
      statusIcon: <Check className="size-[8px]" style={{ color: T.accent }} />,
      title: "Genesis",
      color: T.accent,
      items: [
        "Robot Identity On-chain",
        "Real-time Status",
        "Dataset Records",
        "Demo Site",
      ],
    },
    {
      phase: "PHASE 2",
      status: "active" as const,
      statusIcon: <Circle className="size-[8px]" style={{ color: T.slate }} />,
      title: "Open Platform",
      color: T.slate,
      items: [
        "3rd-party Registration",
        "Data Marketplace MVP",
        "Wallet Integration",
        "Quality Verification",
      ],
    },
    {
      phase: "PHASE 3",
      status: "upcoming" as const,
      statusIcon: null,
      title: "Operator Network",
      color: T.textMuted,
      items: [
        "Teleop Interface",
        "Task System",
        "Operator Cert",
        "Real-time Streaming",
      ],
    },
    {
      phase: "PHASE 4",
      status: "upcoming" as const,
      statusIcon: null,
      title: "Full Economy",
      color: T.textMuted,
      items: [
        "Token Staking",
        "Cross-chain Bridge",
        "AI Model Market",
        "Autonomous Tasks",
      ],
    },
  ];

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      <SectionLabel number="S8" label="ROADMAP" />

      {/* Phase cards */}
      <FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-4">
          {phases.map((p, i) => (
            <div
              key={i}
              className={`${i < phases.length - 1 ? "border-b md:border-b-0 md:border-r" : ""}`}
              style={{ borderColor: T.border }}
            >
              <motion.div className="p-[24px] md:p-[28px] h-full cursor-default" style={{ borderTop: `2px solid ${p.color}` }} whileHover={{ backgroundColor: T.surfaceHover, ...pixelShadowHover(p.color) }}>
                {/* Phase label + status */}
                <div className="flex items-center gap-[8px] mb-[16px]">
                  <p
                    className={`${PX} text-[9px]`}
                    style={{ color: p.color }}
                  >
                    {p.phase}
                  </p>
                  {p.statusIcon}
                </div>

                {/* Title */}
                <p className={`${PX} text-[12px] md:text-[13px] mb-[20px] leading-[1.8]`} style={{ color: T.text }}>
                  {p.title}
                </p>

                {/* Items */}
                <div className="space-y-[10px]">
                  {p.items.map((item, j) => (
                    <p
                      key={j}
                      className={`${PX} text-[8px] leading-[2]`}
                      style={{ color: p.status === "upcoming" ? T.textDim : T.textMuted }}
                    >
                      - {item}
                    </p>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CTA Section — centered revolution call
   ═══════════════════════════════════════════════ */
function CTASection() {
  const [email, setEmail] = useState("");

  return (
    <div className="border-b" style={{ borderColor: T.border }}>
      <FadeIn>
        <div
          className="m-[24px] md:m-[36px] py-[48px] md:py-[64px] flex flex-col items-center text-center"
          style={{ border: `1px dashed ${T.border}` }}
        >
          <h2
            className={`${PX} text-[16px] md:text-[22px] lg:text-[26px] leading-[1.6] mb-[32px]`}
            style={{ color: T.text }}
          >
            Be Part of the Robot Data Revolution
          </h2>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-[1px] mb-[28px]">
            <motion.button
              className={`${PX} text-[9px] md:text-[10px] px-[18px] py-[12px] cursor-pointer`}
              style={{ backgroundColor: T.accent, color: T.bg }}
              whileHover={{ opacity: 0.9 }}
              whileTap={{ scale: 0.97 }}
            >
              View Our Robots
            </motion.button>
            <motion.button
              className={`${PX} text-[9px] md:text-[10px] px-[18px] py-[12px] cursor-pointer border`}
              style={{ borderColor: T.border, color: T.text }}
              whileHover={{ backgroundColor: T.surfaceHover }}
            >
              Register Your Robot
            </motion.button>
            <motion.button
              className={`${PX} text-[9px] md:text-[10px] px-[18px] py-[12px] cursor-pointer border`}
              style={{ borderColor: T.border, color: T.text }}
              whileHover={{ backgroundColor: T.surfaceHover }}
            >
              Read Whitepaper
            </motion.button>
          </div>

          {/* Email waitlist */}
          <div className="flex items-center">
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${PX} text-[9px] px-[16px] py-[12px] w-[220px] md:w-[280px] outline-none bg-transparent border`}
              style={{ borderColor: T.border, color: T.text }}
            />
            <motion.button
              className={`${PX} text-[9px] px-[16px] py-[12px] cursor-pointer shrink-0`}
              style={{ backgroundColor: T.text, color: T.bg }}
              whileHover={{ opacity: 0.9 }}
              whileTap={{ scale: 0.97 }}
            >
              Join Waitlist
            </motion.button>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Footer — minimal, full-width
   ═══════════════════════════════════════════════ */
export function Footer() {
  return (
    <footer>
      <div
        className="flex flex-col md:flex-row items-center justify-between px-[24px] md:px-[36px] py-[20px] border-t"
        style={{ borderColor: T.border }}
      >
        <p
          className={`${PX} ${FS.xs} mb-[12px] md:mb-0`}
          style={{ color: T.textDim }}
        >
          © 2026 Robo-Data Protocol
        </p>
        <div className="flex items-center gap-[20px]">
          {["Docs", "GitHub", "Twitter", "Discord"].map((item) => (
            <motion.a
              key={item}
              href="#"
              className={`${PX} ${FS.xs} cursor-pointer`}
              style={{ color: T.textMuted }}
              whileHover={{ color: T.accent }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   Main Export — seamless section stacking (content only, no Header/Footer)
   ═══════════════════════════════════════════════ */
export default function RoboDataLanding() {
  return (
    <>
      <AnnouncementBanner />
      <HeroSection />
      <ProblemsSection />
      <RolesSection />
      <LiveNetworkSection />
      <ActiveRobotsSection />
      <DataPreviewSection />
      <TokenomicsSection />
      <RoadmapSection />
      <CTASection />
    </>
  );
}