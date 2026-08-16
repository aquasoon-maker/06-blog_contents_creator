import { CheckIcon } from "@/components/common/icons";
import styles from "./Toast.module.css";

type Props = {
  message: string | null;
};

export function Toast({ message }: Props) {
  if (!message) return null;
  return (
    <div className={styles.toast} role="status">
      <span className={styles.icon}>
        <CheckIcon size={16} />
      </span>
      {message}
    </div>
  );
}
