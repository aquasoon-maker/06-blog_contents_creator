import type { ReactNode } from "react";
import styles from "./IconButton.module.css";

type Props = {
  onClick: () => void;
  title: string;
  children: ReactNode;
  variant?: "default" | "danger" | "favorite";
  active?: boolean;
};

export function IconButton({ onClick, title, children, variant = "default", active = false }: Props) {
  const classNames = [styles.button, styles[variant]];
  if (active) classNames.push(styles.active);
  return (
    <button type="button" onClick={onClick} title={title} aria-label={title} className={classNames.join(" ")}>
      {children}
    </button>
  );
}
