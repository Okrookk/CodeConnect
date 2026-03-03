import React from "react";
import { Person, AccessTier, Recommendation } from "../types";
import {
  AboutCenter,
  ActionsRowCenter,
  CircleGhost,
  CirclePrimary,
  DiscoverCard,
  InfoCenter,
  InterestsCenter,
  Meta,
  MiniChip,
  MiniTag,
  Muted,
  PicLarge,
  ReasonBadge,
  Reasons,
  Stacks,
  Subtle,
  Username,
} from "../styles";

type Props = {
  person: Person;
  tier: AccessTier;
  usingRecs: boolean;
  rec?: Recommendation;
  distanceKm?: number;
  onDismiss(): void;
  onConnect(): void;
};

export const ExploreHeroCard: React.FC<Props> = ({
  person: current,
  tier,
  usingRecs,
  rec,
  distanceKm,
  onDismiss,
  onConnect,
}) => {
  return (
    <>
      <DiscoverCard>
        <PicLarge>
          <img
            src={current.profile_pic || "/default-avatar.svg"}
            alt={`${current.first_name} ${current.last_name}`}
          />
        </PicLarge>

        <InfoCenter>
          <h3>
            {current.first_name} {current.last_name}{" "}
            <Username>@{current.username}</Username>
          </h3>

          <Meta>
            <b>{current.location}</b> • {current.experience_level || "N/A"}
            {typeof distanceKm === "number" ? <> • {distanceKm} km</> : null}
            {usingRecs && rec?.score != null ? (
              <> • Score {rec.score.toFixed(2)}</>
            ) : null}
          </Meta>

          {current.tech_stacks?.length > 0 && (
            <>
              {tier === "connected" && (
                <Stacks>
                  {current.tech_stacks.map((s) => (
                    <MiniTag key={s}>{s}</MiniTag>
                  ))}
                </Stacks>
              )}
              {tier === "pending" && (
                <Stacks>
                  {current.tech_stacks.slice(0, 3).map((s) => (
                    <MiniTag key={s}>{s}</MiniTag>
                  ))}
                  {current.tech_stacks.length > 3 && (
                    <Muted>+{current.tech_stacks.length - 3} more</Muted>
                  )}
                </Stacks>
              )}
              {tier === "recommended" && (
                <Stacks>
                  {current.tech_stacks.slice(0, 2).map((s) => (
                    <MiniTag key={s}>{s}</MiniTag>
                  ))}
                  {current.tech_stacks.length > 2 && <Muted>+ more</Muted>}
                </Stacks>
              )}
            </>
          )}

          {current.about_me && (
            <>
              {tier === "connected" && (
                <AboutCenter>{current.about_me}</AboutCenter>
              )}
              {tier !== "connected" && (
                <AboutCenter>
                  {(current.about_me || "").slice(0, 119)}…
                </AboutCenter>
              )}
            </>
          )}

          {tier === "connected" && current.interests?.length > 0 && (
            <InterestsCenter>
              {current.interests.map((i) => (
                <MiniChip key={i}>{i}</MiniChip>
              ))}
            </InterestsCenter>
          )}

          {tier === "pending" && current.interests?.length > 0 && (
            <InterestsCenter>
              {current.interests.slice(0, 3).map((i) => (
                <MiniChip key={i}>{i}</MiniChip>
              ))}
              {current.interests.length > 3 && (
                <Muted>+{current.interests.length - 3} more</Muted>
              )}
            </InterestsCenter>
          )}

          {usingRecs && rec?.reasons?.length ? (
            <Reasons>
              {rec.reasons.map((r) => (
                <ReasonBadge key={r}>{r}</ReasonBadge>
              ))}
            </Reasons>
          ) : null}
        </InfoCenter>
      </DiscoverCard>

      <ActionsRowCenter>
        <CircleGhost type="button" onClick={onDismiss} aria-label="Dismiss">
          Dismiss
        </CircleGhost>
        <CirclePrimary
          type="button"
          onClick={onConnect}
          aria-label="Send Request"
        >
          Connect
        </CirclePrimary>
      </ActionsRowCenter>
    </>
  );
};
