"use client";

import { useRouter } from "next/navigation";

export default function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-lg bg-white p-6 text-black shadow-xl"
      >
        <button
          onClick={() => router.back()}
          className="absolute right-3 top-3 text-gray-500 hover:text-black font-bold text-xl"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}