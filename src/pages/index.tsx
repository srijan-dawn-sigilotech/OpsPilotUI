import React from "react";

export default function OpsPilotBrand() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 blur-3xl opacity-30 bg-cyan-500 rounded-full"></div>

        {/* Brand Text */}
        <h1 className="relative text-6xl md:text-8xl font-extrabold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">
            Ops
          </span>
          <span className="text-white">Pilot</span>
        </h1>
      </div>
    </div>
  );
}