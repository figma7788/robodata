import { motion } from "motion/react";
import { T, PX, FS } from "./shared-theme";
import { FadeIn } from "./RoboDataLanding";

export default function DashboardPage() {
  return (
    <div>
      {/* ─── Page Header ─── */}
      <div className="px-[24px] md:px-[36px] pt-[24px] md:pt-[32px] pb-[16px]">
        <p className={`${PX} ${FS.xxs} mb-[8px]`} style={{ color: T.textDim }}>
          PAGE 3/3
        </p>
        <div className="flex items-baseline gap-[12px] flex-wrap">
          <h1
            className={`${PX} text-[20px] md:text-[28px] lg:text-[32px]`}
            style={{ color: T.text }}
          >
            Dashboard
          </h1>
          <span className={`${PX} ${FS.xs}`} style={{ color: T.textDim }}>
            — /dashboard
          </span>
        </div>
      </div>

      {/* ─── Accent Divider ─── */}
      <div className="px-[24px] md:px-[36px]">
        <div className="h-[3px]" style={{ backgroundColor: T.accent }} />
      </div>

      {/* ─── Connect Wallet Card ─── */}
      <div className="px-[24px] md:px-[36px] py-[32px] md:py-[48px]">
        <FadeIn>
          <div
            className="border py-[60px] md:py-[80px] flex flex-col items-center justify-center text-center"
            style={{ borderColor: T.border }}
          >
            {/* Lock Icon */}
            <svg
              width="48"
              height="48"
              viewBox="0 0 16 16"
              className="mb-[20px] md:w-[56px] md:h-[56px]"
              style={{ imageRendering: "pixelated" }}
            >
              {/* Shackle */}
              <rect x="5" y="1" width="2" height="1" fill={T.accent} />
              <rect x="9" y="1" width="2" height="1" fill={T.accent} />
              <rect x="4" y="2" width="1" height="4" fill={T.accent} />
              <rect x="11" y="2" width="1" height="4" fill={T.accent} />
              <rect x="5" y="0" width="6" height="1" fill={T.accent} />
              {/* Body */}
              <rect x="3" y="6" width="10" height="9" fill={T.accent} />
              {/* Keyhole */}
              <rect x="7" y="9" width="2" height="2" fill={T.bg} />
              <rect x="7.5" y="11" width="1" height="2" fill={T.bg} />
            </svg>

            {/* Title */}
            <h2
              className={`${PX} text-[13px] md:text-[15px] mb-[12px]`}
              style={{ color: T.text }}
            >
              Connect Wallet to Access
            </h2>

            {/* Description */}
            <p
              className={`${PX} ${FS.xs} max-w-[480px] mb-[28px] px-[16px]`}
              style={{ color: T.textDim, lineHeight: "1.8" }}
            >
              Connect your Web3 wallet to view your dashboard, check in daily, and earn points.
            </p>

            {/* Button */}
            <motion.button
              className={`${PX} ${FS.xs} px-[24px] py-[12px] cursor-pointer`}
              style={{ backgroundColor: T.text, color: T.bg }}
              whileHover={{ opacity: 0.85 }}
              whileTap={{ scale: 0.97 }}
            >
              Connect Wallet
            </motion.button>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}