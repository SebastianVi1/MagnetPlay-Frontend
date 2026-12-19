import type { ReactNode } from "react";
import NavBar from "../NavBar/NavBar";
import styles from "./Layout.module.css";

export interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  fullBleed?: boolean;
}

export default function Layout({
  children,
  showNav = true,
  fullBleed = false,
}: LayoutProps) {
  const variant = !showNav ? styles.bare : fullBleed ? styles.fullBleed : "";
  return (
    <>
      {showNav && <NavBar />}
      <main className={`${styles.main} ${variant}`}>{children}</main>
    </>
  );
}
