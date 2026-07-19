"use client";

import { IconMenu2, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/portfolio";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Soham Shah home">
        <span className="brand-mark">S</span>
        <span>Soham Shah</span>
      </a>
      <nav className={open ? "nav open" : "nav"} aria-label="Primary navigation">
        {navigation.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
            {item}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">Let&apos;s talk</a>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <IconX size={22} /> : <IconMenu2 size={22} />}
      </button>
    </header>
  );
}
