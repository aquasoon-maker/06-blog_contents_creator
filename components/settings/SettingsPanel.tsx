"use client";

import { LENGTH_OPTIONS, VARIANT_COUNT_OPTIONS } from "@/lib/constants";
import type { ContentType, ModelName, ModelSelection, Settings } from "@/types/blogGen";
import { ExtraInstructions } from "./ExtraInstructions";
import { GenerateFooter } from "./GenerateFooter";
import { ModelSelectorGrid } from "./ModelSelectorGrid";
import { SegmentedControl } from "./SegmentedControl";
import { TextField } from "./TextField";
import { ToneSelector } from "./ToneSelector";
import styles from "./SettingsPanel.module.css";

type Props = {
  settings: Settings;
  updateSettings: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  modelSelection: ModelSelection;
  updateModel: (type: ContentType, model: ModelName) => void;
  onGenerate: () => void;
};

export function SettingsPanel({ settings, updateSettings, modelSelection, updateModel, onGenerate }: Props) {
  return (
    <section className={styles.panel}>
      <div className={styles.stack}>
        <TextField
          label="주제"
          required
          value={settings.topic}
          onChange={(v) => updateSettings("topic", v)}
          placeholder="예: 가을 홈카페 원두 고르는 법"
        />
        <TextField
          label="키워드"
          hint="쉼표로 구분 (선택)"
          value={settings.keywords}
          onChange={(v) => updateSettings("keywords", v)}
          placeholder="예: 홈카페, 가을 원두, 원두 추천"
        />
        <ToneSelector value={settings.tone} onChange={(v) => updateSettings("tone", v)} />

        <div className={styles.twoCol}>
          <TextField
            label="타겟 독자"
            hint="(선택)"
            value={settings.targetReader}
            onChange={(v) => updateSettings("targetReader", v)}
            placeholder="예: 홈카페를 시작한 커피 입문자"
          />
          <div className={styles.twoColInner}>
            <SegmentedControl
              label="길이"
              options={LENGTH_OPTIONS}
              value={settings.length}
              onChange={(v) => updateSettings("length", v)}
            />
            <SegmentedControl
              label="변형 개수"
              options={VARIANT_COUNT_OPTIONS}
              value={settings.variantCount}
              onChange={(v) => updateSettings("variantCount", v)}
              formatLabel={(v) => `${v}개`}
            />
          </div>
        </div>

        <ExtraInstructions value={settings.extraInstructions} onChange={(v) => updateSettings("extraInstructions", v)} />

        <ModelSelectorGrid modelSelection={modelSelection} onChange={updateModel} />

        <GenerateFooter variantCount={settings.variantCount} disabled={!settings.topic.trim()} onGenerate={onGenerate} />
      </div>
    </section>
  );
}
