import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icon, { BrandMark } from "../Icon/Icon";
import { useAuth } from "../../hooks/useAuth";
import styles from "./NavBar.module.css";

const links = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/tv", label: "TV shows", icon: "tv" },
  { to: "/search", label: "Search", icon: "search" },
  { to: "/favorites", label: "Favorites", icon: "heart" },
] as const;

export default function NavBar() {
  const { state, isAuthenticated, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
      <Link to="/" className={styles.brand}>
        <BrandMark />
        MagnetPlay
      </Link>

      <nav className={styles.links} aria-label="Main">
        {links.map(({ to, label, icon }) => (
          <NavLink key={to} to={to} end={to === "/"} className={styles.link}>
            <Icon name={icon} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.account}>
        {isAuthenticated() ? (
          <>
            <span className={styles.user}>
              <Icon name="user" size={18} />
              <span>{state.user?.username}</span>
            </span>
            <button
              type="button"
              className={styles.textButton}
              onClick={signOut}
            >
              Sign out
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-quiet">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
