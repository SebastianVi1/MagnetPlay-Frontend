import type { InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "../Icon/Icon";
import { useMovies } from "../../hooks/useTitles";
import styles from "./AuthShell.module.css";

interface AuthShellProps {
  title: string;
  intro: string;
  error: string | null;
  submitLabel: string;
  busy: boolean;
  onSubmit: () => void;
  children: ReactNode;
  footer: ReactNode;
}

/** Shared frame for signing in and creating an account. */
export default function AuthShell({
  title,
  intro,
  error,
  submitLabel,
  busy,
  onSubmit,
  children,
  footer,
}: AuthShellProps) {
  const { titles: movies } = useMovies("all");
  const posters = movies.filter((movie) => movie.tmdbPosterUrl).slice(0, 16);

  return (
    <div className={styles.shell}>
      <div className={styles.panel}>
        <Link to="/" className={styles.brand}>
          <BrandMark />
          MagnetPlay
        </Link>
        <div className={styles.content}>
          <h1>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <form
            className={styles.form}
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            {children}
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {submitLabel}
            </button>
          </form>
          <p className={styles.switch}>{footer}</p>
        </div>
      </div>
      <div className={styles.wall} aria-hidden="true">
        {posters.map((movie) => (
          <img key={movie.id} src={movie.tmdbPosterUrl} alt="" />
        ))}
      </div>
    </div>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Field({ label, ...input }: FieldProps) {
  return (
    <label className={styles.field}>
      {label}
      <input required {...input} />
    </label>
  );
}
