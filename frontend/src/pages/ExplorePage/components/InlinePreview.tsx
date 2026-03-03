import React from "react";
import { Person, AccessTier } from "../types";
import {
  InlineAbout,
  InlinePreview as SInlinePreview,
  InlineStacks,
} from "../styles";
import { truncate } from "../utils/format";

type Props = {
  person?: Person;
  tier?: AccessTier;
};

export const InlinePreview: React.FC<Props> = ({ person: p, tier: t }) => {
  if (!p) return null;
  const tier = t ?? "recommended";
  const showStacks =
    tier === "connected" ? p.tech_stacks : p.tech_stacks.slice(0, 2);

  return (
    <SInlinePreview>
      <span>
        <b>{p.location || "Unknown"}</b> • {p.experience_level || "N/A"}
      </span>

      {!!showStacks.length && (
        <InlineStacks>
          {showStacks.map((s) => (
            <small key={s} className="chip">
              {s}
            </small>
          ))}
          {tier !== "connected" && p.tech_stacks.length > showStacks.length && (
            <small className="muted">+ more</small>
          )}
        </InlineStacks>
      )}

      {!!p.about_me && (
        <InlineAbout>
          {tier === "connected" ? p.about_me : truncate(p.about_me, 90)}
        </InlineAbout>
      )}
    </SInlinePreview>
  );
};
