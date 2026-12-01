import { useEffect, useState } from 'react'

interface IntroAnimationProps {
  onComplete: () => void
}

export default function IntroAnimation({
  onComplete,
}: IntroAnimationProps) {
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFinished(true)

      setTimeout(() => {
        onComplete()
      }, 350)
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[9999] pointer-events-none ${
        finished ? 'intro-fade-out' : ''
      }`}
      style={{
        background: 'var(--bg)',
      }}
    >
      {/* Animated SkillsBridge logo */}
      <div className="intro-logo">
        <div className="intro-icon">
          🚇
        </div>

        <div className="intro-text">
          Skills<span>Bridge</span>
        </div>
      </div>

      <style>{`
        .intro-logo {
          position: fixed;
          top: 50%;
          left: 50%;

          display: flex;
          align-items: center;
          gap: 15px;

          transform:
            translate(-50%, -50%)
            scale(1);

          animation:
            introMoveLogo 2.5s
            ease-in-out
            forwards;
        }

        .intro-icon {
          width: 90px;
          height: 90px;

          border-radius: 22px;

          display: flex;
          align-items: center;
          justify-content: center;

          background:
            linear-gradient(
              135deg,
              var(--primary),
              #A78BFA
            );

          font-size: 42px;

          box-shadow:
            0 15px 40px
            rgba(124, 92, 255, 0.3);

          animation:
            introIconPop 0.8s
            ease-out;
        }

        .intro-text {
          font-size: 52px;
          font-weight: 900;

          letter-spacing: -2px;
          white-space: nowrap;

          color: var(--navy);
        }

        .intro-text span {
          color: var(--primary);
        }

        .intro-fade-out {
          animation:
            introOverlayFade 0.35s
            ease forwards;
        }

        /* Icon pops into the center */

        @keyframes introIconPop {
          0% {
            transform: scale(0);
            opacity: 0;
          }

          70% {
            transform: scale(1.15);
          }

          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        /* Center → sidebar */

        @keyframes introMoveLogo {
          0% {
            top: 50%;
            left: 50%;

            transform:
              translate(-50%, -50%)
              scale(1);

            opacity: 1;
          }

          25% {
            transform:
              translate(-50%, -50%)
              scale(1.08);
          }

          60% {
            opacity: 1;
          }

          100% {
            top: 37px;
            left: 35px;

            transform:
              translate(0, -50%)
              scale(0.48);

            opacity: 0;
          }
        }

        @keyframes introOverlayFade {
          from {
            opacity: 1;
          }

          to {
            opacity: 0;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .intro-text {
            font-size: 35px;
          }

          .intro-icon {
            width: 65px;
            height: 65px;
            font-size: 30px;
          }
        }
      `}</style>
    </div>
  )
}