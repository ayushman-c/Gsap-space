"use client";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060515]">
      <div className="premium-glass rounded-2xl px-8 py-6 flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-full border-4 border-white/15 border-t-[#a58bff] animate-spin" />
        <p className="text-sm tracking-[0.2em] uppercase text-gray-200">Loading</p>
      </div>
    </div>
  );
}
