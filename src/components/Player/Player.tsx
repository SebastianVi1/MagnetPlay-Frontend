import { useState } from "react";
import Icon from "../Icon/Icon";
import styles from "./Player.module.css";

interface PlayerProps {
  src: string;
  title: string;
  kind?: "movie" | "episode";
  onClose: () => void;
}

export default function Player({
  src,
  title,
  kind = "movie",
  onClose,
}: PlayerProps) {
  const [status, setStatus] = useState<"waiting" | "ready" | "failed">(
    "waiting"
  );
  const [attempt, setAttempt] = useState(0);

  const retry = () => {
    setStatus("waiting");
    setAttempt((count) => count + 1);
  };

  return (
    <section className={styles.stage} aria-label={`${title} player`}>
      <video
        key={attempt}
        src={src}
        // Until it can play, our own message stands in for the controls.
        controls={status === "ready"}
        autoPlay
        playsInline
        controlsList="nodownload"
        onCanPlay={() => setStatus("ready")}
        onError={() => setStatus("failed")}
      >
        <track
          label="English"
          kind="subtitles"
          srcLang="en"
          src="/api/subtitles/movie.en.vtt"
        />
        <track
          label="Spanish"
          kind="subtitles"
          srcLang="es"
          src="/api/subtitles/movie.es.vtt"
        />
      </video>

      {status === "waiting" && (
        <div className={styles.overlay} role="status">
          <span className={styles.spinner} />
          <strong>Loading the {kind}</strong>
          <p>This can take a minute if few people are sharing it.</p>
        </div>
      )}

      {status === "failed" && (
        <div className={`${styles.overlay} ${styles.failed}`} role="alert">
          <strong>This {kind} couldn't be played</strong>
          <p>
            Nobody may be sharing it right now, or your browser can't play its
            video format.
          </p>
          <button type="button" className="btn btn-primary" onClick={retry}>
            Try again
          </button>
        </div>
      )}

      <button
        type="button"
        className={styles.close}
        aria-label="Close player"
        onClick={onClose}
      >
        <Icon name="close" />
      </button>
    </section>
  );
}
