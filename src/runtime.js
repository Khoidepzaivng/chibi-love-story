// Chibi Love Story — GSAP runtime for 60s continuous vertical animation
// Pin: hyperframes@0.8.181
// Composition: root "main", 1080×1920, 30fps, duration 60s

// Register paused root timeline
window.__timelines = window.__timelines || {};
window.__timelines["main"] = gsap.timeline({ paused: true });

// ============= GLOBAL ANIMATIONS =============

// 1. Background elements
function initBackground() {
  // Night sky with moon
  gsap.to(".moon", {
    duration: 60,
    rotation: 360,
    ease: "linear",
    // start: { opacity: 1 }
  });

  // Falling blossoms - continuous
  gsap.utils.toArray(".blossom").forEach(blossom => {
    gsap.fromTo(blossom,
      { y: -100, opacity: 1, scale: 1 },
      { y: 1920, opacity: 0, scale: 0.5, ease: "none", duration: 6 },
      "+=6" // loop with repeat
    );
  });
}

// 2. Haneul animations
function initHaneul() {
  // Walk animation
  gsap.fromTo(".haneul",
    { x: 0, rotation: 0 },
    { x: 800, rotation: 5, ease: "linear", duration: 5 },
    "walk-start"
  );

  // Blush animation at t=3s
  gsap.fromTo(".haneul .blush",
    { opacity: 0 },
    { opacity: 1, ease: "power1.out", duration: 1 },
    "walk-start+=3"
  );

  // Daydream hearts at t=5s
  gsap.fromTo(".heart-sparkle",
    { opacity: 0, scale: 0 },
    { opacity: 1, scale: 1.5, ease: "back.out(1.7)", duration: 2 },
    "walk-start+=5"
  );

  // Embarrassed freeze at t=30s
  gsap.fromTo(".haneul",
    { x: 800, rotation: 5 },
    { x: 800, rotation: 0, ease: "power2.in", duration: 1, onComplete: () => {
      // Turn to stone
      gsap.to(".haneul .face", { duration: 0.5, borderColor: "#666", boxShadow: "0 0 10px #666" });
    } },
    "grandma-start"
  );

  // Recovery at t=42s
  gsap.fromTo(".haneul",
    { x: 800, rotation: 0 },
    { x: 0, rotation: 0, ease: "power2.out", duration: 1, onComplete: recoverHaneul },
    "recovery-start"
  );

  // Close-up at t=55s
  gsap.fromTo(".haneul",
    { x: 0, rotation: 0, scale: 1 },
    { scale: 1.5, ease: "power2.inOut", duration: 1 },
    "ending-start"
  );

  // Wink at t=57s
  gsap.fromTo(".haneul .eye .eye-highlight",
    { opacity: 1, width: 8 },
    { opacity: 0, width: 0, duration: 0.5 },
    "ending-start+=2"
  );

  // Wave at t=58s
  gsap.fromTo(".haneul .hand",
    { rotation: 0 },
    { rotation: -30, ease: "power1.out", duration: 0.5 },
    "ending-start+=1"
  );

  // Heart gesture at t=59s
  gsap.fromTo(".handeul .hand .heart",
    { x: 0 },
    { x: -20, ease: "power1.out", duration: 0.5 },
    "ending-start+=1"
  );

  // Head shake at t=59.5s
  gsap.fromTo(".haneul",
    { rotation: 0 },
    { rotation: -10, ease: "back.out(1.7)", duration: 0.5, onComplete: () => {
      gsap.to(".haneul", { rotation: 0, duration: 0.5 });
    } },
    "ending-start+=1.5"
  );
}

// Helper: recover Haneul from statue state
function recoverHaneul() {
  gsap.to(".haneul .face", { duration: 0.3, borderColor: var(--cute-purple), boxShadow: "none" });
  gsap.to(".haneul", { ease: "power1.out", duration: 1 });
}

// 3. Fox boy animations
function initFox() {
  // Slow motion approach from t=5s to t=18s
  gsap.fromTo(".fox",
    { x: 800, opacity: 0, scale: 0 },
    { x: 500, opacity: 1, scale: 1, ease: "power1.in", duration: 13 },
    "fox-start"
  );

  // Fox stops at t=7s
  gsap.to(".fox", { duration: 0.5, x: 550, ease: "power1.in", duration: 0.5 }, "fox-start+=7");

  // Fox smiles at t=10s
  gsap.fromTo(".fox .mouth",
    { stroke: var(--cute-purple) },
    { stroke: var(--cute-pink), duration: 0.5 }, "fox-start+=10"
  );

  // Fox confused at t=22s (after hand reach)
  gsap.fromTo(".fox",
    { rotation: 0 },
    { rotation: -10, ease: "confused", duration: 1 }, "hand-reach-start+=12"
  );

  // Fox runs away at t=40s (towards toilet sign)
  gsap.to(".fox", { duration: 2, x: 1000, ease: "power2.in", duration: 2 }, "grandma-start+=10");
}

// 4. Grandma animations
function initGrandma() {
  // Grandma enters at t=30s from left
  gsap.fromTo(".grandma",
    { x: -200 },
    { x: 100, ease: "power2.out", duration: 1 }, "grandma-start"
  );

  // Grandma laughs at t=33s
  gsap.fromTo(".grandma .mouth",
    { width: 10 },
    { width: 30, ease: "bounce.out", duration: 0.5 }, "grandma-start+=3"
  );

  // Grandma point at Haneul
  gsap.fromTo(".grandma .hand",
    { rotation: 0 },
    { rotation: 45, ease: "power1.out", duration: 0.5 }, "grandma-start+=5"
  );
}

// Initialize all animations on page load
document.addEventListener("DOMContentLoaded", () => {
  initBackground();
  initHaneul();
  initFox();
  initGrandma();
  
  // Start the master timeline
  if (window.__timelines["main"]) {
    window.__timelines["main"].play();
  }
});