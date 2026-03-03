import React, { useEffect, useState, useCallback } from "react";
import {
  Actions,
  BlackButton,
  Divider,
  FilterRow,
  SectionHeader,
  SideSection,
  SmallNumberInput,
  SumChip,
  WeightsFooter,
  WeightsGrid,
  WeightsRow,
} from "../styles";
import YesNoSegment from "./YesNoSegment";
import { RecWeightsData } from "../types";
import { format2, withinTolerance } from "../utils/format";

type Props = {
  weights: RecWeightsData;
  setWeights: (w: RecWeightsData) => void;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onAutoBalance: () => void;
};

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const round2 = (n: number) => Math.round(n * 100) / 100;

// Allow digits and one decimal separator (dot/comma), or empty while typing
const EDIT_RE = /^[0-9]*[.,]?[0-9]*$/;
// Fully parseable number (no trailing dot)
const FULL_RE = /^[0-9]+(?:\.[0-9]+)?$/;

const toClean = (s: string) => s.replace(",", ".");
const toDisplay = (n: number) => format2(clamp01(n));

const RecommendationWeights: React.FC<Props> = ({
  weights,
  setWeights,
  isEditing,
  onEdit,
  onSave,
  onCancel,
  onAutoBalance,
}) => {
  const weightSum =
    weights.location_weight +
    weights.tech_weight +
    weights.interest_weight +
    weights.looking_for_weight;

  // Draft strings so typing doesn't fight with formatting
  const [locDraft, setLocDraft] = useState<string>(
    toDisplay(weights.location_weight)
  );
  const [techDraft, setTechDraft] = useState<string>(
    toDisplay(weights.tech_weight)
  );
  const [intDraft, setIntDraft] = useState<string>(
    toDisplay(weights.interest_weight)
  );
  const [lookDraft, setLookDraft] = useState<string>(
    toDisplay(weights.looking_for_weight)
  );

  // When entering edit mode or when weights change externally, sync drafts
  useEffect(() => {
    if (!isEditing) {
      setLocDraft(toDisplay(weights.location_weight));
      setTechDraft(toDisplay(weights.tech_weight));
      setIntDraft(toDisplay(weights.interest_weight));
      setLookDraft(toDisplay(weights.looking_for_weight));
    } else {
      // entering editing: initialize with current values (2 decimals)
      setLocDraft((prev) => prev ?? toDisplay(weights.location_weight));
      setTechDraft((prev) => prev ?? toDisplay(weights.tech_weight));
      setIntDraft((prev) => prev ?? toDisplay(weights.interest_weight));
      setLookDraft((prev) => prev ?? toDisplay(weights.looking_for_weight));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isEditing,
    weights.location_weight,
    weights.tech_weight,
    weights.interest_weight,
    weights.looking_for_weight,
  ]);

  const makeHandlers = useCallback(
    (
      key: keyof Pick<
        RecWeightsData,
        | "location_weight"
        | "tech_weight"
        | "interest_weight"
        | "looking_for_weight"
      >,
      draft: string,
      setDraft: (s: string) => void
    ) => {
      const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isEditing) return;
        const raw = e.target.value;
        if (raw === "" || EDIT_RE.test(raw)) {
          setDraft(raw);

          const cleaned = toClean(raw);
          if (FULL_RE.test(cleaned)) {
            const num = clamp01(parseFloat(cleaned));
            const r = round2(num);
            setWeights({ ...weights, [key]: r });
          }
        }
      };

      const onBlur = () => {
        const cleaned = toClean(draft || "0");
        const parsed = parseFloat(cleaned);
        const num = Number.isFinite(parsed) ? clamp01(parsed) : 0;
        const r = round2(num);
        setWeights({ ...weights, [key]: r });
        setDraft(toDisplay(r));
      };

      return { onChange, onBlur };
    },
    [isEditing, setWeights, weights]
  );

  const locHandlers = makeHandlers("location_weight", locDraft, setLocDraft);
  const techHandlers = makeHandlers("tech_weight", techDraft, setTechDraft);
  const intHandlers = makeHandlers("interest_weight", intDraft, setIntDraft);
  const lookHandlers = makeHandlers(
    "looking_for_weight",
    lookDraft,
    setLookDraft
  );

  return (
    <SideSection>
      <SectionHeader>
        <h2>Recommendation Weights</h2>
        <Actions>
          {!isEditing ? (
            <button onClick={onEdit}>Edit</button>
          ) : (
            <>
              <button onClick={onSave}>Save</button>
              <span style={{ width: 8 }} />
              <button onClick={onCancel}>Cancel</button>
            </>
          )}
        </Actions>
      </SectionHeader>

      <WeightsGrid>
        <WeightsRow>
          <label title="Weight for distance / location proximity">
            Location
          </label>
          <SmallNumberInput
            // use text to avoid the native number formatter fighting typing
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={isEditing ? locDraft : toDisplay(weights.location_weight)}
            onChange={locHandlers.onChange}
            onBlur={locHandlers.onBlur}
            disabled={!isEditing}
          />
        </WeightsRow>

        <WeightsRow>
          <label title="Weight for matching tech stacks">Tech Stack</label>
          <SmallNumberInput
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={isEditing ? techDraft : toDisplay(weights.tech_weight)}
            onChange={techHandlers.onChange}
            onBlur={techHandlers.onBlur}
            disabled={!isEditing}
          />
        </WeightsRow>

        <WeightsRow>
          <label title="Weight for overlapping interests">Interests</label>
          <SmallNumberInput
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={isEditing ? intDraft : toDisplay(weights.interest_weight)}
            onChange={intHandlers.onChange}
            onBlur={intHandlers.onBlur}
            disabled={!isEditing}
          />
        </WeightsRow>

        <WeightsRow>
          <label title="Weight for what people are looking for">
            Looking For
          </label>
          <SmallNumberInput
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={
              isEditing ? lookDraft : toDisplay(weights.looking_for_weight)
            }
            onChange={lookHandlers.onChange}
            onBlur={lookHandlers.onBlur}
            disabled={!isEditing}
          />
        </WeightsRow>
      </WeightsGrid>

      <WeightsFooter>
        <SumChip data-ok={withinTolerance(weightSum, 1, 1e-3)}>
          Sum: {format2(weightSum)}
        </SumChip>
        <BlackButton
          type="button"
          onClick={onAutoBalance}
          disabled={!isEditing}
          title="Normalize weights so they sum to 1.00"
        >
          Auto-balance
        </BlackButton>
      </WeightsFooter>

      <Divider />

      <FilterRow>
        <YesNoSegment
          id="filter_prim"
          value={weights.filter_by_primary_lang}
          onChange={(v) =>
            setWeights({ ...weights, filter_by_primary_lang: v })
          }
          disabled={!isEditing}
        />
        <label htmlFor="filter_prim">
          Filter by my Primary Programming Language
        </label>
      </FilterRow>
    </SideSection>
  );
};

export default RecommendationWeights;
