import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Bot, Search, MapPin, Wifi, WifiOff, Wrench, ArrowUpRight, X, Wallet } from "lucide-react";
import { T, PX, FS, pixelShadowHover } from "./shared-theme";
import { FadeIn } from "./RoboDataLanding";

/* ─── Progress Bar ─── */
function ProgressBar({
  label,
  value,
  suffix = "%",
  color,
}: {
  label: string;
  value: number;
  suffix?: string;
  color?: string;
}) {
  const barColor = color || T.textMuted;
  return (
    <div className="flex items-center gap-[8px] flex-1 min-w-[140px]">
      <span className={`${PX} ${FS.xxs} shrink-0 w-[28px]`} style={{ color: T.textDim }}>
        {label}
      </span>
      <div
        className="flex-1 h-[6px] relative"
        style={{ backgroundColor: T.surface }}
      >
        <motion.div
          className="h-full"
          style={{ backgroundColor: barColor }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <span className={`${PX} ${FS.xxs} shrink-0 w-[36px] text-right`} style={{ color: T.textMuted }}>
        {value}{suffix}
      </span>
    </div>
  );
}

/* ─── Status Badge ─── */
function StatusBadge({ status }: { status: string }) {
  const colorMap: Record<string, string> = {
    Online: T.moss,
    Offline: T.textDim,
    Maintenance: T.amber,
  };
  const iconMap: Record<string, React.ReactNode> = {
    Online: <Wifi className="size-[8px]" />,
    Offline: <WifiOff className="size-[8px]" />,
    Maintenance: <Wrench className="size-[8px]" />,
  };
  return (
    <span
      className={`${PX} ${FS.xs} flex items-center gap-[6px]`}
      style={{ color: colorMap[status] || T.textMuted }}
    >
      <span
        className="size-[6px] rounded-full inline-block"
        style={{ backgroundColor: colorMap[status] || T.textMuted }}
      />
      {status}
    </span>
  );
}

/* ─── Tag Chip ─── */
function TagChip({ label }: { label: string }) {
  return (
    <span
      className={`${PX} ${FS.xxs} px-[8px] py-[4px] border`}
      style={{ borderColor: T.border, color: T.textMuted }}
    >
      {label}
    </span>
  );
}

/* ─── Robot Data ─── */
const ROBOTS = [
  {
    name: "Atlas-7 Manipulator",
    type: "Industrial Arm",
    id: "RBD-0x7A3F",
    icon: "claw",
    location: "Shenzhen, CN",
    status: "Online",
    cpu: 67,
    mem: 67,
    bat: 45,
    temp: 92,
    tempC: 38,
    tags: ["6-DOF Manipulation", "Force Sensing", "Visual SLAM", "Precision Grasping"],
    txHash: "0x97c043...861d",
    block: "#1,201,344",
    date: "2025-09-15",
  },
  {
    name: "NavBot Pro",
    type: "Mobile Navigator",
    id: "RBD-0x2B9E",
    icon: "rover",
    location: "Tokyo, JP",
    status: "Online",
    cpu: 34,
    mem: 34,
    bat: 61,
    temp: 78,
    tempC: 31,
    tags: ["LiDAR Navigation", "Obstacle Avoidance", "Path Planning"],
    txHash: "0x6076cc...3e86",
    block: "#1,205,891",
    date: "2025-10-08",
  },
  {
    name: "HumanoidX",
    type: "Humanoid Bipedal",
    id: "RBD-0x3C1D",
    icon: "humanoid",
    location: "San Francisco, US",
    status: "Offline",
    cpu: 0,
    mem: 0,
    bat: 0,
    temp: 100,
    tempC: 22,
    tags: ["Bipedal Locomotion", "Dual-arm Manipulation", "Full-body Motion"],
    txHash: "0x727869...2587",
    block: "#1,218,402",
    date: "2025-11-22",
  },
  {
    name: "AgroSweep v2",
    type: "Agricultural Drone",
    id: "RBD-0x5E4A",
    icon: "drone",
    location: "Iowa, US",
    status: "Maintenance",
    cpu: 0,
    mem: 0,
    bat: 0,
    temp: 100,
    tempC: 22,
    tags: ["Aerial Survey", "Crop Detection", "Terrain Mapping"],
    txHash: "0x1b1890...ca77",
    block: "#1,230,117",
    date: "2025-12-10",
  },
];

const TX_LOG = [
  { hash: "0x97c043...861d", robot: "Atlas-7 Manipulator", icon: "claw", block: "#1,201,344", date: "2025-09-15", status: "Confirmed" },
  { hash: "0x6076cc...3e86", robot: "NavBot Pro", icon: "rover", block: "#1,205,891", date: "2025-10-08", status: "Confirmed" },
  { hash: "0x727869...2587", robot: "HumanoidX", icon: "humanoid", block: "#1,218,402", date: "2025-11-22", status: "Confirmed" },
  { hash: "0x1b1890...ca77", robot: "AgroSweep v2", icon: "drone", block: "#1,230,117", date: "2025-12-10", status: "Confirmed" },
];

/* ─── Robot Icon ─── */
function RobotIcon({ type, size = 24 }: { type: string; size?: number }) {
  const s = size;
  const common = { width: s, height: s, viewBox: "0 0 16 16", style: { imageRendering: "pixelated" as const } };
  const c = T.accent;
  const c2 = T.rust;
  const c3 = T.amber;
  const c4 = T.moss;

  const icons: Record<string, React.ReactNode> = {
    claw: (
      <svg {...common}>
        {/* Arm base */}
        <rect x="7" y="12" width="2" height="4" fill={c} />
        <rect x="5" y="14" width="6" height="2" fill={c} />
        {/* Arm shaft */}
        <rect x="7" y="6" width="2" height="6" fill={c} />
        {/* Claw left */}
        <rect x="4" y="2" width="2" height="5" fill={c} />
        <rect x="3" y="2" width="1" height="2" fill={c} />
        {/* Claw right */}
        <rect x="10" y="2" width="2" height="5" fill={c} />
        <rect x="12" y="2" width="1" height="2" fill={c} />
        {/* Joint */}
        <rect x="6" y="5" width="4" height="2" fill={c} />
      </svg>
    ),
    rover: (
      <svg {...common}>
        {/* Body */}
        <rect x="2" y="5" width="12" height="6" fill={c2} />
        {/* Antenna */}
        <rect x="7" y="1" width="2" height="4" fill={c2} />
        <rect x="6" y="1" width="4" height="1" fill={c2} />
        {/* Eye */}
        <rect x="6" y="7" width="2" height="2" fill={T.bg} />
        <rect x="9" y="7" width="2" height="2" fill={T.bg} />
        {/* Wheels */}
        <rect x="3" y="11" width="3" height="3" fill={c2} />
        <rect x="10" y="11" width="3" height="3" fill={c2} />
        <rect x="4" y="12" width="1" height="1" fill={T.bg} />
        <rect x="11" y="12" width="1" height="1" fill={T.bg} />
      </svg>
    ),
    humanoid: (
      <svg {...common}>
        {/* Head */}
        <rect x="5" y="0" width="6" height="5" fill={c3} />
        {/* Eyes */}
        <rect x="6" y="2" width="1" height="1" fill={T.bg} />
        <rect x="9" y="2" width="1" height="1" fill={T.bg} />
        {/* Body */}
        <rect x="5" y="5" width="6" height="6" fill={c3} />
        {/* Core */}
        <rect x="7" y="7" width="2" height="2" fill={T.bg} />
        {/* Arms */}
        <rect x="3" y="5" width="2" height="5" fill={c3} />
        <rect x="11" y="5" width="2" height="5" fill={c3} />
        {/* Legs */}
        <rect x="5" y="11" width="2" height="5" fill={c3} />
        <rect x="9" y="11" width="2" height="5" fill={c3} />
      </svg>
    ),
    drone: (
      <svg {...common}>
        {/* Propellers */}
        <rect x="1" y="3" width="5" height="1" fill={c4} />
        <rect x="10" y="3" width="5" height="1" fill={c4} />
        {/* Prop shafts */}
        <rect x="3" y="4" width="1" height="2" fill={c4} />
        <rect x="12" y="4" width="1" height="2" fill={c4} />
        {/* Body */}
        <rect x="4" y="6" width="8" height="4" fill={c4} />
        {/* Camera */}
        <rect x="7" y="8" width="2" height="1" fill={T.bg} />
        {/* Landing gear */}
        <rect x="3" y="10" width="2" height="1" fill={c4} />
        <rect x="11" y="10" width="2" height="1" fill={c4} />
        <rect x="2" y="11" width="4" height="1" fill={c4} />
        <rect x="10" y="11" width="4" height="1" fill={c4} />
      </svg>
    ),
  };

  return <>{icons[type] || icons.humanoid}</>;
}

/* ─── Animated Counter ─── */
function Counter({ value, prefix = "" }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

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
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}
    </span>
  );
}

/* ═══════════════════════════════════════════════
   Robot Card
   ═══════════════════════════════════════════════ */
function RobotCard({ robot }: { robot: (typeof ROBOTS)[0] }) {
  return (
    <motion.div
      className="border p-[20px] md:p-[24px]"
      style={{ borderColor: T.border }}
      whileHover={pixelShadowHover(T.accent)}
      transition={{ duration: 0.15 }}
    >
      {/* Top Row: Icon + Name + Status */}
      <div className="flex items-start justify-between mb-[12px]">
        <div className="flex items-start gap-[12px]">
          <RobotIcon type={robot.icon} size={20} />
          <div>
            <p className={`${PX} ${FS.md} mb-[4px]`} style={{ color: T.text }}>
              {robot.name}
            </p>
            <p className={`${PX} ${FS.xs} flex items-center gap-[8px] flex-wrap`} style={{ color: T.textDim }}>
              <span>{robot.type}</span>
              <span>·</span>
              <span style={{ color: T.accent }}>{robot.id}</span>
              <span>·</span>
              <span className="flex items-center gap-[4px]">
                <MapPin className="size-[7px]" style={{ color: T.rust }} />
                {robot.location}
              </span>
            </p>
          </div>
        </div>
        <StatusBadge status={robot.status} />
      </div>

      {/* Progress Bars — 2x2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[24px] gap-y-[8px] mb-[14px]">
        <ProgressBar label="CPU" value={robot.cpu} color={robot.cpu > 60 ? T.amber : T.textMuted} />
        <ProgressBar label="MEM" value={robot.mem} />
        <ProgressBar label="BAT" value={robot.bat} color={robot.bat < 30 ? T.rust : T.textMuted} />
        <ProgressBar label="TEMP" value={robot.temp} suffix={`%`} color={robot.temp > 90 ? T.rust : T.textMuted} />
      </div>

      {/* Temperature readout */}
      <div className="flex items-center justify-end mb-[14px]">
        <span className={`${PX} ${FS.xxs}`} style={{ color: T.textDim }}>
          {robot.tempC}°C
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-[6px] mb-[14px]">
        {robot.tags.map((tag) => (
          <TagChip key={tag} label={tag} />
        ))}
      </div>

      {/* Footer: Tx info */}
      <p className={`${PX} ${FS.xs}`} style={{ color: T.textDim }}>
        Reg Tx:{" "}
        <span style={{ color: T.accent }}>{robot.txHash}</span>
        {" · Block "}
        {robot.block}
        {" · "}
        {robot.date}
      </p>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   Register Robot Modal
   ═══════════════════════════════════════════════ */
function RegisterRobotModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-[16px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        className="relative w-full max-w-[520px] border"
        style={{ backgroundColor: T.bg, borderColor: T.border }}
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 10 }}
        transition={{ duration: 0.15 }}
      >
        {/* CRT scanline overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)",
          }}
        />

        {/* Header row */}
        <div
          className="flex items-center justify-between px-[20px] md:px-[28px] py-[18px] border-b"
          style={{ borderColor: T.border }}
        >
          <div className="flex items-center gap-[10px]">
            {/* Pixel robot head */}
            <svg width={36} height={36} viewBox="0 0 18 18" style={{ imageRendering: "pixelated", flexShrink: 0, overflow: "visible" }}>
              {/* Antenna */}
              <rect x="8" y="0" width="2" height="2" fill={T.accent} />
              <rect x="7" y="0" width="1" height="1" fill={T.accent} />
              <rect x="10" y="0" width="1" height="1" fill={T.accent} />
              {/* Head top */}
              <rect x="4" y="2" width="10" height="2" fill={T.accent} />
              {/* Head body */}
              <rect x="3" y="4" width="12" height="8" fill={T.accent} />
              {/* Eyes */}
              <rect x="5" y="6" width="3" height="2" fill={T.bg} />
              <rect x="10" y="6" width="3" height="2" fill={T.bg} />
              {/* Pupils */}
              <rect x="6" y="6" width="1" height="1" fill={T.moss} />
              <rect x="11" y="6" width="1" height="1" fill={T.moss} />
              {/* Mouth */}
              <rect x="7" y="10" width="4" height="1" fill={T.bg} />
              {/* Ears */}
              <rect x="1" y="5" width="2" height="4" fill={T.accent} />
              <rect x="15" y="5" width="2" height="4" fill={T.accent} />
              {/* Chin / Neck */}
              <rect x="4" y="12" width="10" height="2" fill={T.accent} />
            </svg>
            <div>
              <p className={`${PX} ${FS.md}`} style={{ color: T.text }}>
                Register Your Robot
              </p>
              <p className={`${PX} ${FS.xxs} mt-[4px]`} style={{ color: T.textDim }}>
                Connect wallet + verify hardware PIN to register on-chain
              </p>
            </div>
          </div>
          <motion.button
            onClick={onClose}
            className="size-[28px] flex items-center justify-center border cursor-pointer"
            style={{ borderColor: T.border, color: T.textMuted }}
            whileHover={{ backgroundColor: T.surfaceHover, color: T.text }}
          >
            <X className="size-[10px]" />
          </motion.button>
        </div>

        {/* Body */}
        <div className="px-[20px] md:px-[28px] py-[36px] flex flex-col items-center gap-[24px]">
          <p className={`${PX} ${FS.sm}`} style={{ color: T.textMuted }}>
            Connect your wallet first
          </p>
          <motion.button
            className={`${PX} ${FS.xs} px-[28px] py-[12px] flex items-center gap-[8px] cursor-pointer border`}
            style={{
              backgroundColor: T.text,
              color: T.bg,
              borderColor: T.text,
            }}
            whileHover={{
              opacity: 0.85,
              boxShadow: `4px 4px 0px ${T.accent}`,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <Wallet className="size-[10px]" />
            Connect Wallet
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   Explorer Page
   ═══════════════════════════════════════════════ */
export default function ExplorerPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRobots, setFilteredRobots] = useState(ROBOTS);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredRobots(ROBOTS);
      return;
    }
    const q = searchQuery.toLowerCase();
    setFilteredRobots(
      ROBOTS.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.txHash.toLowerCase().includes(q)
      )
    );
  };

  const filteredTxLog = searchQuery.trim()
    ? TX_LOG.filter(
        (tx) =>
          tx.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tx.robot.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : TX_LOG;

  return (
    <div>
      {/* ─── Page Header ─── */}
      <div
        className="border-b px-[24px] md:px-[36px] py-[24px] md:py-[32px]"
        style={{ borderColor: T.border }}
      >
        <div className="flex items-start justify-between flex-wrap gap-[16px]">
          <div>
            <p className={`${PX} ${FS.xxs} mb-[8px]`} style={{ color: T.textDim }}>
              PAGE 2/3
            </p>
            <h1
              className={`${PX} text-[20px] md:text-[28px] lg:text-[32px] mb-[6px]`}
              style={{ color: T.text }}
            >
              Explorer
            </h1>
            <p className={`${PX} ${FS.xs}`} style={{ color: T.textDim }}>
              — /explorer
            </p>
          </div>
          <motion.button
            className={`${PX} ${FS.xs} px-[16px] py-[12px] flex items-center gap-[8px] cursor-pointer`}
            style={{ backgroundColor: T.text, color: T.bg }}
            whileHover={{ opacity: 0.85 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowRegisterModal(true)}
          >
            <Bot className="size-[12px]" />
            Register Robot
          </motion.button>
        </div>
      </div>

      {/* ─── Stats Bar ─── */}
      <FadeIn>
        <div
          className="border-b flex items-center flex-wrap"
          style={{ borderColor: T.border }}
        >
          <div
            className="px-[24px] md:px-[36px] py-[16px] border-r border-l-[3px]"
            style={{ borderColor: T.border, borderLeftColor: T.accent }}
          >
            <p className={`${PX} text-[26px] md:text-[32px]`} style={{ color: T.text }}>
              <Counter value={4} />
            </p>
            <p className={`${PX} ${FS.sm} mt-[4px]`} style={{ color: T.textMuted }}>
              Robots On-chain
            </p>
          </div>
          <div
            className="px-[24px] md:px-[36px] py-[16px] border-r"
            style={{ borderColor: T.border }}
          >
            <p className={`${PX} text-[26px] md:text-[32px]`} style={{ color: T.text }}>
              <Counter value={4} />
            </p>
            <p className={`${PX} ${FS.sm} mt-[4px]`} style={{ color: T.textMuted }}>
              On-chain Tx
            </p>
          </div>
          <div
            className="px-[24px] md:px-[36px] py-[16px] border-r"
            style={{ borderColor: T.border }}
          >
            <p className={`${PX} text-[26px] md:text-[32px]`} style={{ color: T.text }}>
              <Counter value={1248903} prefix="#" />
            </p>
            <p className={`${PX} ${FS.sm} mt-[4px]`} style={{ color: T.textMuted }}>
              Latest Block
            </p>
          </div>
          <div className="px-[24px] md:px-[36px] py-[16px] ml-auto">
            <span
              className={`${PX} ${FS.xxs} flex items-center gap-[6px]`}
              style={{ color: T.moss }}
            >
              <motion.span
                className="size-[6px] rounded-full inline-block"
                style={{ backgroundColor: T.moss }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Network Active
            </span>
          </div>
        </div>
      </FadeIn>

      {/* ─── Search Bar ─── */}
      <FadeIn>
        <div
          className="border-b px-[24px] md:px-[36px] py-[20px]"
          style={{ borderColor: T.border }}
        >
          <div className="flex items-center gap-[1px]">
            <input
              type="text"
              placeholder="Search Robot ID (RBD-0x...) or Tx Hash (0x...)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className={`${PX} ${FS.xs} flex-1 px-[16px] py-[12px] outline-none bg-transparent border`}
              style={{ borderColor: T.border, color: T.text }}
            />
            <motion.button
              onClick={handleSearch}
              className={`${PX} ${FS.xs} px-[20px] py-[12px] cursor-pointer flex items-center gap-[6px] border shrink-0`}
              style={{
                borderColor: T.border,
                backgroundColor: T.surface,
                color: T.text,
              }}
              whileHover={{ backgroundColor: T.surfaceHover }}
            >
              <Search className="size-[10px]" />
              Search
            </motion.button>
          </div>
        </div>
      </FadeIn>

      {/* ─── Registered Robots ─── */}
      <div
        className="px-[24px] md:px-[36px] pt-[28px] pb-[12px]"
      >
        <FadeIn>
          <h2
            className={`${PX} text-[16px] md:text-[20px] mb-[20px]`}
            style={{ color: T.text }}
          >
            Registered Robots
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-[16px] mb-[36px]">
          {filteredRobots.map((robot, i) => (
            <FadeIn key={robot.id} delay={i * 0.08}>
              <RobotCard robot={robot} />
            </FadeIn>
          ))}
          {filteredRobots.length === 0 && (
            <div className="py-[40px] text-center">
              <p className={`${PX} ${FS.sm}`} style={{ color: T.textDim }}>
                No robots found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ─── On-chain Registration Log ─── */}
      <div
        className="px-[24px] md:px-[36px] pb-[48px]"
      >
        <FadeIn>
          <h2
            className={`${PX} text-[16px] md:text-[20px] mb-[6px]`}
            style={{ color: T.text }}
          >
            On-chain Registration Log
          </h2>
          <p className={`${PX} ${FS.xs} mb-[20px]`} style={{ color: T.textDim }}>
            Each robot has one registration transaction, proving its verified identity.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: 700 }}>
              <thead>
                <tr
                  className="border-b border-t"
                  style={{ borderColor: T.border }}
                >
                  {["TX HASH", "ROBOT", "BLOCK", "DATE", "STATUS"].map((h) => (
                    <th
                      key={h}
                      className={`${PX} ${FS.xs} py-[10px] pr-[16px] text-left tracking-[0.15em]`}
                      style={{ color: T.textDim }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredTxLog.map((tx, i) => (
                  <motion.tr
                    key={tx.hash}
                    className="border-b"
                    style={{ borderColor: T.border }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    whileHover={{ backgroundColor: T.surfaceHover }}
                  >
                    <td className={`${PX} ${FS.sm} py-[12px] pr-[16px]`} style={{ color: T.accent }}>
                      {tx.hash}
                    </td>
                    <td className={`${PX} ${FS.base} py-[12px] pr-[16px]`} style={{ color: T.text }}>
                      <span className="flex items-center gap-[8px]">
                        <RobotIcon type={tx.icon} size={14} />
                        {tx.robot}
                      </span>
                    </td>
                    <td className={`${PX} ${FS.sm} py-[12px] pr-[16px]`} style={{ color: T.textMuted }}>
                      {tx.block}
                    </td>
                    <td className={`${PX} ${FS.sm} py-[12px] pr-[16px]`} style={{ color: T.textMuted }}>
                      {tx.date}
                    </td>
                    <td className={`${PX} ${FS.xs} py-[12px]`}>
                      <span className="flex items-center gap-[5px]" style={{ color: T.moss }}>
                        <span
                          className="size-[5px] rounded-full inline-block"
                          style={{ backgroundColor: T.moss }}
                        />
                        {tx.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
                {filteredTxLog.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className={`${PX} ${FS.xs} py-[24px] text-center`}
                      style={{ color: T.textDim }}
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>

      <AnimatePresence>
        {showRegisterModal && (
          <RegisterRobotModal onClose={() => setShowRegisterModal(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}