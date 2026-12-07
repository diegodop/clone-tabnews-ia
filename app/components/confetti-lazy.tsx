"use client";

import dynamic from "next/dynamic";

const ConfettiEffect = dynamic(() => import("./confetti-effect"), {
  ssr: false,
});

export default ConfettiEffect;
