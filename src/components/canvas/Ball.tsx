import React, { useRef, useState } from "react";

export type TSkillCubeItem = {
  name: string;
  icon: string;
};

export type TSkillGlassCubeProps = {
  icon: string;
  name: string;
  accent?: "red" | "blue";
  delaySeconds?: number;
  active?: boolean;
  onClick?: () => void;
};

const DEFAULT_ROTATION = { x: -16, y: -24 };

/**
 * Small 3D translucent frosted-glass cube with a stacked glass base plate.
 * Zero auto-rotation: users manually drag/roll each cube in 3D with mouse or touch,
 * click to select the skill, and double-click to reset the cube angle.
 */
export const SkillGlassCube: React.FC<TSkillGlassCubeProps> = ({
  icon,
  name,
  accent = "blue",
  active = false,
  onClick,
}) => {
  const [rotation, setRotation] = useState(DEFAULT_ROTATION);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: DEFAULT_ROTATION.x,
    originY: DEFAULT_ROTATION.y,
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      originX: rotation.x,
      originY: rotation.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = event.clientX - dragState.current.startX;
    const dy = event.clientY - dragState.current.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragState.current.moved = true;
    }

    setRotation({
      x: dragState.current.originX - dy * 0.65,
      y: dragState.current.originY + dx * 0.65,
    });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const wasDrag = dragState.current.moved;
    dragState.current.active = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!wasDrag && onClick) {
      onClick();
    }
  };

  const handleDoubleClick = () => {
    setRotation(DEFAULT_ROTATION);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setRotation((prev) => ({ ...prev, y: prev.y - 25 }));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setRotation((prev) => ({ ...prev, y: prev.y + 25 }));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setRotation((prev) => ({ ...prev, x: prev.x + 25 }));
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setRotation((prev) => ({ ...prev, x: prev.x - 25 }));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    } else if (event.key === "r" || event.key === "R") {
      setRotation(DEFAULT_ROTATION);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${name} — drag or use arrow keys to rotate 3D cube, double-click to reset`}
      aria-pressed={active}
      onKeyDown={handleKeyDown}
      className={`group flex w-full flex-col items-center gap-3 rounded-2xl border px-2.5 pb-4 pt-5 text-center outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent-blue sm:gap-4 sm:px-3 sm:pb-5 sm:pt-7 ${
        active
          ? accent === "red"
            ? "border-accent/70 bg-surface"
            : "border-accent-blue/70 bg-surface"
          : "border-white/[0.08] bg-tertiary hover:border-white/[0.2] hover:bg-surface/75"
      }`}
    >
      <div
        className={`skill-cube-stage relative flex h-[88px] w-full flex-col items-center justify-center sm:h-[104px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        <div
          className={`skill-cube ${
            isDragging ? "skill-cube--dragging" : "skill-cube--settled"
          } ${
            active
              ? accent === "red"
                ? "skill-cube--red"
                : "skill-cube--blue"
              : ""
          }`}
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {/* Front face with sharp SVG skill icon */}
          <div className="skill-cube-face skill-cube-face--front">
            <img
              src={icon}
              alt=""
              className="pointer-events-none h-9 w-9 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:h-11 sm:w-11"
              draggable={false}
            />
          </div>

          {/* Back translucent glass face */}
          <div className="skill-cube-face skill-cube-face--back">
            <img
              src={icon}
              alt=""
              className="pointer-events-none h-8 w-8 object-contain opacity-45"
              draggable={false}
            />
          </div>

          {/* Right frosted blue-tinted glass edge face */}
          <div className="skill-cube-face skill-cube-face--right" />

          {/* Left frosted red-tinted glass edge face */}
          <div className="skill-cube-face skill-cube-face--left" />

          {/* Top cream catch-light glass face */}
          <div className="skill-cube-face skill-cube-face--top" />

          {/* Bottom obsidian glass face */}
          <div className="skill-cube-face skill-cube-face--bottom" />
        </div>

        {/* Stacked translucent glass base plate */}
        <div className="pointer-events-none mt-2 flex flex-col items-center -space-y-2.5 opacity-80">
          <div
            className={`skill-cube-base ${
              accent === "red" ? "border-accent/40" : "border-accent-blue/40"
            }`}
          />
          <div className="skill-cube-base scale-90 opacity-50" />
        </div>
      </div>

      <span
        onClick={onClick}
        className={`cursor-pointer text-[12px] font-medium leading-snug transition-colors duration-150 sm:text-[13px] ${
          active ? "text-cream" : "text-secondary group-hover:text-cream"
        }`}
      >
        {name}
      </span>
    </div>
  );
};

export type TBallCanvasProps = {
  icon: string;
  name?: string;
  accent?: "red" | "blue";
  delaySeconds?: number;
  active?: boolean;
  onClick?: () => void;
};

const BallCanvas: React.FC<TBallCanvasProps> = (props) => (
  <SkillGlassCube {...props} name={props.name ?? "Skill"} />
);

export default BallCanvas;
