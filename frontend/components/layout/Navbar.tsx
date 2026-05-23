"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import Container from "../common/Container";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Doctors", href: "/doctors" },
    { label: "Services", href: "/services" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <Container>
        <nav className="flex items-center justify-between py-4">
          <Link href="/">
            <img width={220} height={99} src="/tantran-logo.png" alt="Ayurveda Tantran"></img>
          </Link>

          <ul className="hidden md:flex gap-8 font-medium">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>

          <button className="hidden md:block bg-green-700 text-white px-5 py-2 rounded-xl">
            Appointment
          </button>

          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
        </nav>

        {open && (
          <div className="md:hidden pb-4">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}