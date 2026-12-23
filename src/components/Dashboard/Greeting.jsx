"use client";

import { useEffect, useState } from "react";

function greetingFor(hour) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Greeting({ name }) {
  // Prothome ekta fixed value, jate server ar client HTML mile jay; tarpor visitor-er local shomoy.
  const [text, setText] = useState("Good morning");
  useEffect(() => setText(greetingFor(new Date().getHours())), []);

  return (
    <div>
      <h1 className="text-[22px] font-bold tracking-tight text-tide-900">
        {text}, {name}
      </h1>
      <p className="mt-1 text-sm text-slate-500">Here is where your work stands today.</p>
    </div>
  );
}