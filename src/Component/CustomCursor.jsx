import { useEffect, useRef } from "react";

export default function CustomCursor() {
 
  const isMobile =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

 
  if (isMobile) return null;

  const followerRef = useRef(null);
  const clickMeRef = useRef(null);
  const ambienceRef = useRef(null);

  const isWhiteRef = useRef(false);
  const isHoveringTextRef = useRef(false);
  const ambienceHiddenPermanentlyRef = useRef(false);

  let pos = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let lastPos = { x: 0, y: 0 };

  let hasMoved = false;
  let idleTime = 0;

  const scaleTargetRef = useRef(1);
  let scaleCurrent = 1;

  let ambienceVisible = false;

  const lerp = (a, b, n) => (1 - n) * a + n * b;

  useEffect(() => {
    const follower = followerRef.current;
    const clickMe = clickMeRef.current;
    const ambience = ambienceRef.current;
    if (!follower || !clickMe || !ambience) return;

   
    follower.style.opacity = 0;
    follower.style.visibility = "hidden";
    clickMe.style.opacity = 0;
    ambience.style.opacity = 0;
    ambience.style.visibility = "hidden";

    const onCursorBig = () => {
      scaleTargetRef.current = 7.8;
      clickMe.style.opacity = 1;

      if (!ambienceHiddenPermanentlyRef.current) {
        ambienceVisible = false;
        ambience.style.opacity = 0;
      }
    };

    const onCursorSmall = () => {
      scaleTargetRef.current = 1;
      clickMe.style.opacity = 0;

      if (!ambienceHiddenPermanentlyRef.current) {
        ambienceVisible = true;
        ambience.style.opacity = 1;
      }

      if (!isWhiteRef.current) {
        follower.style.background = "red";
        clickMe.style.color = "white";
      }
    };

    window.addEventListener("cursor-big", onCursorBig);
    window.addEventListener("cursor-small", onCursorSmall);

    const onEnterText = () => (isHoveringTextRef.current = true);
    const onLeaveText = () => (isHoveringTextRef.current = false);
    window.addEventListener("cursor-enter-text", onEnterText);
    window.addEventListener("cursor-leave-text", onLeaveText);

    const onClick = () => {
      if (isHoveringTextRef.current) {
        isWhiteRef.current = !isWhiteRef.current;

        if (isWhiteRef.current) {
          follower.style.background = "white";
          clickMe.style.color = "black";
        } else {
          follower.style.background = "red";
          clickMe.style.color = "white";
        }
      }

      ambienceVisible = false;
      ambienceHiddenPermanentlyRef.current = true;
      ambience.style.opacity = 0;
    };
    window.addEventListener("click", onClick);

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      idleTime = 0;

      if (!hasMoved) {
        hasMoved = true;

        follower.style.visibility = "visible";
        ambience.style.visibility = "visible";
        follower.style.opacity = 1;

        if (!ambienceHiddenPermanentlyRef.current) {
          ambienceVisible = true;
          ambience.style.opacity = 1;
        }
      }
    };
    window.addEventListener("mousemove", onMove);

    
    let rafId = 0;
    const animate = () => {
      pos.x = lerp(pos.x, target.x, 0.12);
      pos.y = lerp(pos.y, target.y, 0.12);

      const dx = pos.x - lastPos.x;
      const dy = pos.y - lastPos.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const stretch = Math.min(speed / 150, 0.35);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      idleTime++;
      const idleX = Math.sin(Date.now() * 0.004) * 1.5;
      const idleY = Math.cos(Date.now() * 0.004) * 1.5;
      const useIdle = idleTime > 20;

      const displayX = useIdle ? pos.x + idleX : pos.x;
      const displayY = useIdle ? pos.y + idleY : pos.y;

      scaleCurrent = lerp(scaleCurrent, scaleTargetRef.current, 0.12);
      const scaleX = (1 + stretch) * scaleCurrent;
      const scaleY = (1 - stretch) * scaleCurrent;

      follower.style.transform = `
        translate3d(${displayX}px, ${displayY}px, 0)
        translate(-50%, -50%)
        rotate(${angle}deg)
        scale(${scaleX}, ${scaleY})
      `;

      clickMe.style.transform = `rotate(${-angle}deg)`;
      ambience.style.transform = `translate(${displayX + 28}px, ${displayY}px)`;
      ambience.style.opacity = ambienceVisible ? 1 : 0;

      lastPos.x = pos.x;
      lastPos.y = pos.y;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("cursor-big", onCursorBig);
      window.removeEventListener("cursor-small", onCursorSmall);
      window.removeEventListener("cursor-enter-text", onEnterText);
      window.removeEventListener("cursor-leave-text", onLeaveText);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={followerRef}
        style={{
          width: "22px",
          height: "22px",
          background: "red",
          borderRadius: "50%",
          position: "fixed",
          left: 0,
          top: 0,
          pointerEvents: "none",
          zIndex: 99999,
          opacity: 0,
          visibility: "hidden",
          transition: "opacity 0.35s ease, background 0.25s ease",
          transform: "translate3d(-50%, -50%, 0)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "8px",
          fontWeight: "bold",
          userSelect: "none",
        }}
      >
        <span
          ref={clickMeRef}
          style={{
            opacity: 0,
            transition: "opacity 0.2s ease",
            color: "white",
            pointerEvents: "none",
            userSelect: "none",
            fontSize: "0.2vw",
            letterSpacing: "0.1px",
          }}
        >
          Click Me
        </span>
      </div>

      <span
        ref={ambienceRef}
        style={{
          position: "fixed",
          left: -10,
          top: -16,
          whiteSpace: "nowrap",
          color: "red",
          fontSize: "1vw",
          pointerEvents: "none",
          userSelect: "none",
          opacity: 0,
          visibility: "hidden",
          transition: "opacity 0.3s ease",
          fontWeight: 500,
          zIndex: 999999,
        }}
      >
        Click for Ambience
      </span>
    </>
  );
}
