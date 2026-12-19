import type { ReactNode } from "react";
import styles from "./Notice.module.css";

interface NoticeProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

/** Empty and error states: what happened, and what to do next. */
export default function Notice({ title, children, action }: NoticeProps) {
  return (
    <div className={styles.notice} role="status">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}
