import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

const AVATAR_GIFS = {
  idle: "/idle.gif",
  walk: "/walk.gif",
  fall: "/fall.gif",
};

const INITIAL_VISITORS = [
  {
    id: 1,
    name: "AARAV",
    message: "Love the playful interaction.",
    color: "#8b5cf6",
    x: 40,
    y: 0,
    vx: 0.45,
  },
  {
    id: 2,
    name: "MAYA",
    message: "This feels like a tiny digital world.",
    color: "#22c55e",
    x: 120,
    y: 0,
    vx: -0.55,
  },
  {
    id: 3,
    name: "NOAH",
    message: "Dragging the little people is so fun.",
    color: "#f97316",
    x: 220,
    y: 0,
    vx: 0.65,
  },
];

const GRAVITY = 0.22;
const FLOOR_OFFSET = 44;
const AVATAR_SIZE = 40;
const PET_WIDTH = 32;
const TITLE_PLATFORM_OFFSET = 4;
const WALK_SPEED = 0.55;

function HeartIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      <path
        fill="currentColor"
        d="M8 4h4v4h4V4h4v4h4v4h-4v4h-4v4h-4v-4H8v-4H4V8h4z"
      />
      <path
        fill="currentColor"
        d="M8 16h4v4h4v4h-4v4h-4v-4H4v-8h4zM20 16h4v8h-4v4h-4v-4h4v-4h4z"
      />
    </svg>
  );
}

function CloseIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 6 18 18M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PaletteIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 3C7.03 3 3 6.58 3 11c0 2.17 1.08 4.15 2.84 5.61.54.45.86 1.12.86 1.82 0 1.3 1.05 2.35 2.35 2.35h1.28c1.41 0 2.56-1.15 2.56-2.56 0-.82.66-1.48 1.48-1.48H16c2.76 0 5-2.24 5-5 0-4.83-4.03-8.74-9-8.74Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="7.5" cy="11" r="1.1" fill="#fff" />
      <circle cx="10" cy="8.5" r="1.1" fill="#fff" />
      <circle cx="13.5" cy="8.6" r="1.1" fill="#fff" />
      <circle cx="16" cy="11.2" r="1.1" fill="#fff" />
    </svg>
  );
}

function TintedGifPet({ src, color, direction = 1, size = PET_WIDTH }) {
  return (
    <div
      className="relative pointer-events-none"
      style={{
        width: size,
        height: size,
        transform: `scaleX(${direction})`,
        filter: `drop-shadow(0 0 8px ${color}66)`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: color,
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    </div>
  );
}

export default function LenInspiredGuestWorld() {
  const worldRef = useRef(null);
  const titleRef = useRef(null);
  const modalRef = useRef(null);
  const rafRef = useRef(null);
  const popupIntervalRef = useRef(null);
  const popupRef = useRef(null);

  const dragRef = useRef({
    activeId: null,
    offsetX: 0,
    offsetY: 0,
  });

  const [worldReady, setWorldReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePopup, setActivePopup] = useState(null);

  const [form, setForm] = useState({
    name: "",
    message: "",
    color: "#97f9f9",
  });

  const [visitors, setVisitors] = useState(() =>
    INITIAL_VISITORS.map((v) => ({
      ...v,
      y: 0,
      vy: 0,
      isDragging: false,
      direction: v.vx >= 0 ? 1 : -1,
      anim: "walk",
    }))
  );

  const visitorsRef = useRef(visitors);

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const getWorldMetrics = () => {
    if (!worldRef.current || !titleRef.current) return null;

    const worldRect = worldRef.current.getBoundingClientRect();
    const titleRect = titleRef.current.getBoundingClientRect();

    return {
      worldWidth: worldRect.width,
      worldHeight: worldRect.height,
      floorY: worldRect.height - FLOOR_OFFSET,
      titleTop: titleRect.top - worldRect.top,
      titleLeft: titleRect.left - worldRect.left,
      titleWidth: titleRect.width,
    };
  };

  const getTitleSegments = (metrics) => {
    const left = metrics.titleLeft;
    const top = metrics.titleTop;
    const width = metrics.titleWidth;

    // approximate top surfaces of L, E, N
    return [
      {
        x1: left + width * 0.02,
        x2: left + width * 0.22,
        y: top - AVATAR_SIZE + TITLE_PLATFORM_OFFSET,
      },
      {
        x1: left + width * 0.30,
        x2: left + width * 0.55,
        y: top - AVATAR_SIZE + TITLE_PLATFORM_OFFSET,
      },
      {
        x1: left + width * 0.66,
        x2: left + width * 0.89,
        y: top - AVATAR_SIZE + TITLE_PLATFORM_OFFSET,
      },
    ];
  };

  const getSupportSurface = (x, y, metrics) => {
    const floorY = metrics.floorY - AVATAR_SIZE;
    const center = x + AVATAR_SIZE / 2;
    const feet = y + AVATAR_SIZE;
    const segments = getTitleSegments(metrics);

    for (const seg of segments) {
      if (
        center >= seg.x1 &&
        center <= seg.x2 &&
        feet >= seg.y + AVATAR_SIZE - 12 &&
        feet <= seg.y + AVATAR_SIZE + 20
      ) {
        return { type: "title", y: seg.y };
      }
    }

    if (feet >= floorY + AVATAR_SIZE - 2) {
      return { type: "floor", y: floorY };
    }

    return null;
  };

  useEffect(() => {
    setWorldReady(true);

    const onResize = () => {
      setWorldReady(false);
      requestAnimationFrame(() => setWorldReady(true));
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!worldReady) return;
    const metrics = getWorldMetrics();
    if (!metrics) return;

    setVisitors((prev) =>
      prev.map((v, index) => {
        const x = clamp(v.x ?? 40 + index * 90, 0, metrics.worldWidth - AVATAR_SIZE);
        const support = getSupportSurface(x, 99999, metrics);

        return {
          ...v,
          x,
          y: support ? support.y : metrics.floorY - AVATAR_SIZE,
        };
      })
    );
  }, [worldReady]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isModalOpen]);

  useEffect(() => {
    if (isModalOpen && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.92, y: 24 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.32,
          ease: "back.out(1.3)",
        }
      );
    }
  }, [isModalOpen]);

  // visitors changes every animation frame, so read it through a ref instead of
  // re-creating the interval/listeners on each tick
  useEffect(() => {
    visitorsRef.current = visitors;
  });

  useEffect(() => {
    const showRandomPopup = () => {
      const valid = visitorsRef.current.filter((v) => v.message?.trim());
      if (!valid.length) return;

      const randomVisitor = valid[Math.floor(Math.random() * valid.length)];

      setActivePopup({
        id: randomVisitor.id,
        text: randomVisitor.message,
      });
    };

    popupIntervalRef.current = setInterval(showRandomPopup, 3800);
    return () => clearInterval(popupIntervalRef.current);
  }, []);

  useEffect(() => {
    const popup = popupRef.current;
    if (!activePopup || !popup) return;

    const tl = gsap.timeline({ onComplete: () => setActivePopup(null) });
    tl.fromTo(
      popup,
      { opacity: 0, y: 18, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }
    ).to(popup, {
      opacity: 0,
      y: -10,
      duration: 0.35,
      delay: 2.4,
      ease: "power2.in",
    });

    return () => tl.kill();
  }, [activePopup]);

  const handlePointerDown = (e, visitorId) => {
    const worldRect = worldRef.current?.getBoundingClientRect();
    const targetVisitor = visitors.find((v) => v.id === visitorId);
    if (!worldRect || !targetVisitor) return;

    dragRef.current.activeId = visitorId;
    dragRef.current.offsetX = e.clientX - worldRect.left - targetVisitor.x;
    dragRef.current.offsetY = e.clientY - worldRect.top - targetVisitor.y;

    setVisitors((prev) =>
      prev.map((v) =>
        v.id === visitorId
          ? { ...v, isDragging: true, vx: 0, vy: 0, anim: "fall" }
          : v
      )
    );

    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const id = dragRef.current.activeId;
    if (!id || !worldRef.current) return;

    const worldRect = worldRef.current.getBoundingClientRect();

    const x = clamp(
      e.clientX - worldRect.left - dragRef.current.offsetX,
      0,
      worldRect.width - AVATAR_SIZE
    );

    const y = clamp(
      e.clientY - worldRect.top - dragRef.current.offsetY,
      0,
      worldRect.height - AVATAR_SIZE
    );

    setVisitors((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              x,
              y,
              isDragging: true,
              anim: "fall",
            }
          : v
      )
    );
  };

  const handlePointerUp = () => {
    const id = dragRef.current.activeId;
    dragRef.current.activeId = null;
    if (!id) return;

    const metrics = getWorldMetrics();
    if (!metrics) return;

    setVisitors((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;

        const support = getSupportSurface(v.x, v.y, metrics);
        const nextVX = Math.random() > 0.5 ? WALK_SPEED : -WALK_SPEED;

        if (support && support.type === "title") {
          return {
            ...v,
            y: support.y,
            isDragging: false,
            vy: 0,
            vx: nextVX,
            direction: nextVX >= 0 ? 1 : -1,
            anim: "walk",
          };
        }

        return {
          ...v,
          isDragging: false,
          vy: 1.1,
          vx: nextVX,
          direction: nextVX >= 0 ? 1 : -1,
          anim: "fall",
        };
      })
    );
  };

  useEffect(() => {
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const metrics = getWorldMetrics();
      if (!metrics) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      setVisitors((prev) =>
        prev.map((v) => {
          if (v.isDragging) return v;

          let x = v.x + v.vx;
          let y = v.y + v.vy;
          let vx = v.vx;
          let vy = v.vy + GRAVITY;
          let anim = "fall";

          const support = getSupportSurface(x, y, metrics);

          if (support) {
            y = support.y;
            vy = 0;
            anim = Math.abs(vx) > 0.05 ? "walk" : "idle";

            if (Math.random() < 0.006) {
              vx = -vx || (Math.random() > 0.5 ? WALK_SPEED : -WALK_SPEED);
            }
          }

          if (x <= 0) {
            x = 0;
            vx = Math.abs(vx || WALK_SPEED);
          }

          if (x >= metrics.worldWidth - AVATAR_SIZE) {
            x = metrics.worldWidth - AVATAR_SIZE;
            vx = -Math.abs(vx || WALK_SPEED);
          }

          const direction = vx >= 0 ? 1 : -1;

          return {
            ...v,
            x,
            y,
            vx,
            vy,
            direction,
            anim,
          };
        })
      );

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [worldReady]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;

    const nextVX = Math.random() > 0.5 ? WALK_SPEED : -WALK_SPEED;

    const newVisitor = {
      id: Date.now(),
      name: form.name.trim().slice(0, 16),
      message: form.message.trim().slice(0, 120),
      color: form.color,
      x: 50 + Math.random() * 140,
      y: 0,
      vx: nextVX,
      vy: 0,
      isDragging: false,
      direction: nextVX >= 0 ? 1 : -1,
      anim: "fall",
    };

    setVisitors((prev) => [...prev, newVisitor]);
    setForm({ name: "", message: "", color: "#97f9f9" });
    setIsModalOpen(false);
  };

  const recentVisitors = useMemo(
    () => visitors.slice(-5).reverse(),
    [visitors]
  );

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#070b1a] text-white">
      <div className="absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_32%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_30%,transparent_75%,rgba(255,255,255,0.02))]" />
      </div>

      <button
        type="button"
        aria-label="Open guestbook"
        onClick={() => setIsModalOpen(true)}
        className="absolute left-5 top-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[#ff8f97] text-[#691d25] shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition hover:scale-105 active:scale-95 md:left-6 md:top-6"
      >
        <HeartIcon className="h-7 w-7" />
      </button>

      <div ref={worldRef} className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 opacity-80">
          {Array.from({ length: 90 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#f1d14b]"
              style={{
                width: i % 7 === 0 ? "4px" : "2px",
                height: i % 7 === 0 ? "4px" : "2px",
                left: `${(i * 9.7) % 100}%`,
                top: `${(i * 13.3) % 100}%`,
                opacity: (i % 5) / 6 + 0.18,
              }}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 top-[18%] flex flex-col items-center px-4 text-center">
          <p className="mb-3 text-[10px] uppercase tracking-[0.38em] text-white/40 md:text-xs">
            Interactive portfolio world
          </p>

          <div
            ref={titleRef}
            className="select-none text-[clamp(4.6rem,16vw,12rem)] font-black leading-none tracking-[-0.08em] text-[#f1d14b]"
          >
            LEN
          </div>

          <p className="mt-3 text-[10px] uppercase tracking-[0.42em] text-white/62 md:text-xs">
            I build games, websites, and dreams
          </p>
        </div>

        {activePopup && (
          <div ref={popupRef} className="guest-popup absolute left-1/2 top-[57%] z-40 w-[min(88vw,360px)] -translate-x-1/2 rounded-xl border border-white/10 bg-white px-4 py-3 text-center text-sm font-medium text-[#101114] shadow-2xl">
            {activePopup.text}
          </div>
        )}

        {visitors.map((visitor) => (
          <div
            key={visitor.id}
            className="absolute z-30 touch-none cursor-grab active:cursor-grabbing"
            style={{
              transform: `translate(${visitor.x}px, ${visitor.y}px)`,
              width: AVATAR_SIZE,
              height: AVATAR_SIZE,
            }}
            onPointerDown={(e) => handlePointerDown(e, visitor.id)}
          >
            <div
              className="absolute left-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white"
              style={{
                bottom: "118%",
                transform: "translateX(-50%)",
                boxShadow: `0 0 0 1px ${visitor.color}55 inset`,
              }}
            >
              {visitor.name}
            </div>

            <TintedGifPet
              src={AVATAR_GIFS[visitor.anim]}
              color={visitor.color}
              direction={visitor.direction}
              size={PET_WIDTH}
            />
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 h-11 border-t border-white/10 bg-black/20" />
      </div>

      {isModalOpen && (
        <div
          className="absolute inset-0 z-[120] flex items-center justify-center bg-black/55 px-4 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guestbook-title"
            className="w-full max-w-[540px] overflow-hidden border border-[#b85f6e] bg-[#f4a1a6] shadow-[0_22px_80px_rgba(0,0,0,0.48)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#b85f6e] bg-[#ee999e] px-4 py-3">
              <h2
                id="guestbook-title"
                className="text-lg font-black uppercase tracking-wide text-[#742936]"
              >
                Write a letter &lt;3
              </h2>

              <button
                type="button"
                aria-label="Close guestbook"
                onClick={() => setIsModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-[#742936] transition hover:bg-black/5"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto bg-[#f3a4aa] p-3 md:p-4">
              <div className="space-y-3">
                {recentVisitors.map((visitor) => (
                  <article
                    key={visitor.id}
                    className="border border-[#7a7a7a] bg-[#e9e9e9]"
                  >
                    <div
                      className="px-3 py-2 text-sm font-bold text-[#111]"
                      style={{ backgroundColor: visitor.color }}
                    >
                      {visitor.name}
                    </div>
                    <p className="px-3 py-3 text-sm text-[#202020]">
                      "{visitor.message}"
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-3 border-t border-[#b85f6e] bg-[#f3a4aa] p-3 md:p-4"
            >
              <div className="flex items-stretch gap-2">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  maxLength={16}
                  placeholder="Who are you? What's your name?"
                  className="h-11 flex-1 border border-[#7a7a7a] bg-[#ececec] px-3 text-sm text-[#111] outline-none placeholder:text-[#7b7b7b] focus:border-[#202020]"
                />

                <div className="flex h-11 w-[132px] items-center gap-2 border border-[#7a7a7a] bg-[#ececec] px-2">
                  <PaletteIcon className="h-4 w-4 text-[#202020]" />
                  <input
                    type="color"
                    value={form.color}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, color: e.target.value }))
                    }
                    className="h-7 w-full cursor-pointer border-none bg-transparent p-0"
                    aria-label="Choose avatar color"
                  />
                </div>
              </div>

              <textarea
                required
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                maxLength={120}
                rows={3}
                placeholder="Leave a message and be a lil guy, please be nice!"
                className="w-full resize-none border border-[#7a7a7a] bg-[#ececec] px-3 py-3 text-sm text-[#111] outline-none placeholder:text-[#7b7b7b] focus:border-[#202020]"
              />

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center border border-[#7a7a7a] bg-[#ececec] px-4 text-sm font-bold uppercase tracking-[0.2em] text-[#111] transition hover:bg-white active:translate-y-px"
              >
                Drop pet
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}