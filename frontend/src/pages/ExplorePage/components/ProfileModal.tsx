import React from "react";
import { AccessTier, Person } from "../types";
import {
  AboutCenter,
  Avatar,
  CloseX,
  InlinePreview as _,
  InterestsCenter,
  Meta,
  MiniChip,
  MiniGhost,
  MiniPrimary,
  MiniTag,
  ModalBody,
  ModalCard,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Muted,
  PrivacyHint,
  Stacks,
  Subtle,
  Username,
} from "../styles";
import { truncate } from "../utils/format";
import { useOnlinePresence } from "../../../utils/presence";
import { OnlineDot } from "../styles";

type Props = {
  person: Person;
  tier: AccessTier;
  onClose(): void;
  onGoToChat(): void;
};

export const ProfileModal: React.FC<Props> = ({
  person: p,
  tier,
  onClose,
  onGoToChat,
}) => {
  const Footer = (
    <ModalFooter>
      {tier === "connected" && (
        <MiniPrimary onClick={onGoToChat}>Go to Chat</MiniPrimary>
      )}
      <MiniGhost onClick={onClose}>Close</MiniGhost>
    </ModalFooter>
  );
  const onlineSet = useOnlinePresence();
  const isOnline = onlineSet.has(p.id);

  return (
    <>
      <ModalOverlay onClick={onClose} />
      <ModalCard role="dialog" aria-modal="true">
        <ModalHeader>
          <strong>Profile</strong>
          <CloseX onClick={onClose} aria-label="Close">
            ×
          </CloseX>
        </ModalHeader>
        <ModalBody>
          <Avatar large style={{ borderRadius: 16, width: 80, height: 80 }}>
            <img src={p.profile_pic || "/default-avatar.svg"} alt="" />
          </Avatar>

          <div>
            <h3>
              {p.first_name} {p.last_name} <Username>@{p.username}</Username>
              <OnlineDot
                $on={isOnline}
                title={isOnline ? "Online" : "Offline"}
                style={{ marginLeft: 8, verticalAlign: "middle" }}
              />
            </h3>
            <Meta>
              <b>{p.location}</b> • {p.experience_level || "N/A"}
            </Meta>

            {tier === "connected" && p.tech_stacks?.length > 0 && (
              <>
                <Subtle>Tech stacks</Subtle>
                <Stacks>
                  {p.tech_stacks.map((s) => (
                    <MiniTag key={s}>{s}</MiniTag>
                  ))}
                </Stacks>
              </>
            )}

            {tier !== "connected" && p.tech_stacks?.length > 0 && (
              <>
                <Subtle>Tech stacks (preview)</Subtle>
                <Stacks>
                  {p.tech_stacks.slice(0, 3).map((s) => (
                    <MiniTag key={s}>{s}</MiniTag>
                  ))}
                  {p.tech_stacks.length > 3 && (
                    <Muted>+{p.tech_stacks.length - 3} more</Muted>
                  )}
                </Stacks>
              </>
            )}

            {!!p.about_me && (
              <>
                <Subtle>About {tier === "connected" ? "" : "(preview)"}</Subtle>
                <AboutCenter>
                  {tier === "connected"
                    ? p.about_me
                    : truncate(p.about_me, 140)}
                </AboutCenter>
              </>
            )}

            {tier === "connected" && p.interests?.length > 0 && (
              <>
                <Subtle>Interests</Subtle>
                <InterestsCenter>
                  {p.interests.map((i) => (
                    <MiniChip key={i}>{i}</MiniChip>
                  ))}
                </InterestsCenter>
              </>
            )}

            {tier !== "connected" && p.interests?.length > 0 && (
              <>
                <Subtle>Interests (preview)</Subtle>
                <InterestsCenter>
                  {p.interests.slice(0, 3).map((i) => (
                    <MiniChip key={i}>{i}</MiniChip>
                  ))}
                  {p.interests.length > 3 && (
                    <Muted>+{p.interests.length - 3} more</Muted>
                  )}
                </InterestsCenter>
              </>
            )}

            {tier !== "connected" && (
              <PrivacyHint>Connect to view full profile details.</PrivacyHint>
            )}

            {Footer}
          </div>
        </ModalBody>
      </ModalCard>
    </>
  );
};
