"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="bg-brand text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-brand-light transition-colors print:hidden"
    >
      Print Door-Check
    </button>
  );
}