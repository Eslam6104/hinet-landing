import React from "react";

/**
 * Reusable Section wrapper to enforce consistent vertical padding
 * and maximum content width across all sections.
 */
export default function Section({
  children,
  className = "",
  innerClassName = "",
  id,
}) {
  return (
    <section
      id={id}
      className={`w-full flex flex-col items-center lg:py-10 py-10 px-4 overflow-hidden ${className}`}
    >
      <div
        className={`w-full max-w-[1400px] flex flex-col items-center ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
