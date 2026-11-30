import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const moveCursor = (e: MouseEvent) => {
      setVisible(true);
      if (ring.current) {
        ring.current.style.left = `${e.clientX}px`;
        ring.current.style.top = `${e.clientY}px`;
      }
    };
    const hide = () => setVisible(false);
    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hide);
    };
  }, [enabled]);

  // Only shown on devices with a real mouse (matches the CSS rule that hides the normal pointer)
  if (!enabled) return null;

  return (
    <div
      ref={ring}
      aria-hidden="true"
      style={{
        opacity: visible ? 1 : 0,
        position: "fixed",
        width: "48px",
        height: "48px",
        border: "2px solid red",
        borderRadius: "50%",
        left: 0,
        top: 0,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        background: "transparent",
        transform: "translate(-50%, -50%)",
        transition: "left 0.08s linear, top 0.08s linear",
        fontWeight: "bold",
        color: "red",
        fontSize: "1.2rem",
        userSelect: "none",
        textTransform: "uppercase",
      }}
    >
      <span style={{ fontStyle: "italic" }}>DK</span>
    </div>
  );
};

export default CustomCursor;
