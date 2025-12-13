"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Posts", href: "/posts" },
    { label: "Ethos", href: "/ethos" },
  ];

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.inner}>
          <div className={styles.logoWrap}>
            <Image
              src="/logo.png"
              alt="Neural Hive Logo"
              width={34}
              height={34}
              className={styles.logo}
            />
          </div>

          <div className={styles.links}>
            {navItems.map((item, index) => (
              <div key={item.href} className={styles.linkWrap}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${
                    pathname === item.href ? styles.active : ""
                  }`}
                >
                  {item.label}
                </Link>
                {index < navItems.length - 1 && (
                  <div className={styles.connector}></div>
                )}
              </div>
            ))}
          </div>
          <div className={styles.writeWrap}>
            <Link href="/write-for-us" className={styles.writeForUs}>
              Write for Us
            </Link>
          </div>

          <div
            className={`${styles.hamburger} ${
              open ? styles.hamburgerActive : ""
            }`}
            onClick={() => setOpen(!open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {open && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/write-for-us"
            className={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            Write for Us
          </Link>
        </div>
      )}
    </>
  );
}
