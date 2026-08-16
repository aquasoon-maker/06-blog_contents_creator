"use client";

import { useState } from "react";
import styles from "./SettingsPanel.module.css";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function ExtraInstructions({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} className={styles.advancedToggle}>
        <span className={`${styles.caret} ${open ? styles.caretOpen : ""}`}>›</span> 추가 지침
      </button>
      {open && (
        <textarea
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="프롬프트에 그대로 반영돼요. 예: 존댓말로, 이모지 없이, 실제 브랜드명은 언급하지 말 것"
          rows={3}
        />
      )}
    </div>
  );
}
