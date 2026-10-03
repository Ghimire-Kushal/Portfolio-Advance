"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

// ── Types ────────────────────────────────────────────────────
export interface SlideTabItem {
  label: string;
  href: string;
}

interface TabProps {
  children: React.ReactNode;
  setPosition: (pos: CursorPosition) => void;
  onClick: () => void;
  href: string;
}

interface CursorPosition {
  left: number;
  width: number;
  opacity: number;
}

// ── SlideTabs ────────────────────────────────────────────────
export const SlideTabs = ({ items }: { items: SlideTabItem[] }) => {
  const pathname = usePathname();
  const [position, setPosition] = useState<CursorPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Determine active tab index from the current URL pathname
  const activeIndex = items.findIndex((item) => item.href === pathname);
  const selected = activeIndex !== -1 ? activeIndex : 0;

  const tabsRef = useRef<(HTMLLIElement | null)[]>([]);

  // Position the cursor on the currently active (route-matched) tab
  useEffect(() => {
    const selectedTab = tabsRef.current[selected];
    if (selectedTab) {
      const { width } = selectedTab.getBoundingClientRect();
      setPosition({
        left: selectedTab.offsetLeft,
        width,
        opacity: 1,
      });
    }
  }, [selected]);

  // Reset cursor back to the active tab when the mouse leaves the container
  const handleMouseLeave = () => {
    const selectedTab = tabsRef.current[selected];
    if (selectedTab) {
      const { width } = selectedTab.getBoundingClientRect();
      setPosition({
        left: selectedTab.offsetLeft,
        width,
        opacity: 1,
      });
    }
  };

  return (
    <ul
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-fit rounded-full border-2 border-[#051A24] bg-white p-1"
    >
      {items.map((tab, i) => (
        <Tab
          key={tab.label}
          ref={(el) => {
            tabsRef.current[i] = el;
          }}
          setPosition={setPosition}
          onClick={() => {}} // Navigation is handled by Link
          href={tab.href}
        >
          {tab.label}
        </Tab>
      ))}

      <Cursor position={position} />
    </ul>
  );
};

// ── Tab ──────────────────────────────────────────────────────
const Tab = React.forwardRef<HTMLLIElement, TabProps>(
  ({ children, setPosition, onClick, href }, ref) => {
    const innerRef = useRef<HTMLLIElement | null>(null);

    // Merge the forwarded ref with the local ref
    const setRefs = (el: HTMLLIElement | null) => {
      innerRef.current = el;
      if (typeof ref === "function") {
        ref(el);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLLIElement | null>).current = el;
      }
    };

    return (
      <li
        ref={setRefs}
        onClick={onClick}
        onMouseEnter={() => {
          if (!innerRef.current) return;
          const { width } = innerRef.current.getBoundingClientRect();
          setPosition({
            left: innerRef.current.offsetLeft,
            width,
            opacity: 1,
          });
        }}
        className="relative z-10 block cursor-pointer px-3 py-1.5 text-xs uppercase text-white mix-blend-difference md:px-5 md:py-3 md:text-base"
      >
        <Link href={href} className="outline-none">
          {children}
        </Link>
      </li>
    );
  }
);

Tab.displayName = "Tab";

// ── Cursor ───────────────────────────────────────────────────
const Cursor = ({ position }: { position: CursorPosition }) => {
  return (
    <motion.li
      animate={{ left: position.left, width: position.width, opacity: position.opacity }}
      className="absolute z-0 h-7 rounded-full bg-[#051A24] md:h-12"
    />
  );
};
