import { motion } from "framer-motion";

interface CinnMascotProps {
  expression?: "wave" | "thumbsup" | "happy" | "wink";
  size?: number;
  className?: string;
  animate?: boolean;
}

const CinnMascot = ({
  expression = "happy",
  size = 120,
  className = "",
  animate = true,
}: CinnMascotProps) => {
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        animate: { y: [0, -6, 0] },
        transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
      }
    : {};

  return (
    <Wrapper {...(wrapperProps as any)} className={className}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Coin body */}
        <circle cx="60" cy="60" r="54" fill="#FFC83D" />
        <circle cx="60" cy="60" r="48" fill="#FFD76A" />
        <circle
          cx="60"
          cy="60"
          r="44"
          stroke="#F5A623"
          strokeWidth="2"
          strokeDasharray="4 4"
          fill="none"
        />

        {/* Eyes */}
        {expression === "wink" ? (
          <>
            <circle cx="44" cy="52" r="4" fill="#1F2937" />
            <path
              d="M72 49 Q76 55 80 49"
              stroke="#1F2937"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <circle cx="44" cy="52" r="4" fill="#1F2937" />
            <circle cx="76" cy="52" r="4" fill="#1F2937" />
          </>
        )}

        {/* Cheeks */}
        <circle cx="36" cy="62" r="5" fill="#FFB347" opacity="0.5" />
        <circle cx="84" cy="62" r="5" fill="#FFB347" opacity="0.5" />

        {/* Mouth */}
        {expression === "wave" || expression === "happy" ? (
          <path
            d="M46 68 Q60 80 74 68"
            stroke="#1F2937"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "thumbsup" ? (
          <path
            d="M48 68 Q60 78 72 68"
            stroke="#1F2937"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M48 68 Q60 78 72 68"
            stroke="#1F2937"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Dollar sign on forehead */}
        <text
          x="60"
          y="40"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#F5A623"
          fontFamily="Montserrat"
        >
          $
        </text>

        {/* Wave hand */}
        {expression === "wave" && (
          <g>
            <motion.g
              animate={{ rotate: [0, 15, -15, 15, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
              style={{ transformOrigin: "105px 45px" }}
            >
              <circle cx="108" cy="36" r="8" fill="#FFC83D" />
              <circle cx="108" cy="36" r="6" fill="#FFD76A" />
              <rect
                x="100"
                y="36"
                width="4"
                height="12"
                rx="2"
                fill="#FFC83D"
              />
            </motion.g>
          </g>
        )}

        {/* Thumbs up */}
        {expression === "thumbsup" && (
          <g>
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <rect
                x="98"
                y="50"
                width="8"
                height="16"
                rx="4"
                fill="#FFC83D"
                stroke="#F5A623"
                strokeWidth="1"
              />
              <rect
                x="100"
                y="38"
                width="6"
                height="16"
                rx="3"
                fill="#FFC83D"
                stroke="#F5A623"
                strokeWidth="1"
              />
            </motion.g>
          </g>
        )}
      </svg>
    </Wrapper>
  );
};

export default CinnMascot;
