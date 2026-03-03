import styled from "styled-components";

/* ===== Theme tokens (inline) ===== */
const OUTLINE = "#222";
const INK = "#111";
const SHADOW = "#000";
const BG = "#fff";
const SOFT_BG = "#fafafa";
const MUTED = "#666";
const ACCENT = "#000";
const DANGER = "#e74c3c";
const RADIUS = "12px";

/* ========== Layout + containers ========== */

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const Main = styled.main`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
  color: ${INK};

  @media (max-width: 640px) {
    padding: 1rem;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 1rem;

  h1 {
    margin: 0;
    text-align: left;
  }

  @media (max-width: 640px) {
    gap: 0.6rem;
  }
`;

export const ErrorText = styled.div`
  color: ${DANGER};
`;

export const Layout = styled.div`
  display: grid;
  gap: 2rem;
  margin-top: 1.5rem;
  grid-template-columns: minmax(260px, 0.7fr) minmax(360px, 1.3fr);

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const CardBase = styled.section`
  background: ${BG};
  border: 2px solid ${OUTLINE};
  border-radius: ${RADIUS};
  box-shadow: 8px 8px ${SHADOW};
  padding: 1.5rem;
  text-align: left;

  @media (max-width: 640px) {
    padding: 1rem;
    box-shadow: 6px 6px ${SHADOW};
  }
`;

export const ConnectionsCard = styled(CardBase)``;
export const ChatCard = styled(CardBase)``;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  justify-content: space-between;

  h2 {
    margin: 0;
  }
`;

/* ========== Lists (left column) ========== */

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0.25rem 0 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ListItem = styled.li<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border: 2px solid ${OUTLINE};
  border-radius: ${RADIUS};
  padding: 0.55rem 0.7rem;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "#f2f2f2" : BG)};
  box-shadow: 3px 3px ${SHADOW};
  transition: transform 0.04s ease, background 0.12s ease;

  &:hover {
    background: #f7f7f7;
    transform: translate(-1px, -1px);
  }

  @media (max-width: 640px) {
    gap: 0.6rem;
    padding: 0.5rem 0.6rem;
    box-shadow: 2px 2px ${SHADOW};
  }
`;

export const Avatar = styled.div<{ small?: boolean }>`
  width: ${({ small }) => (small ? "40px" : "64px")};
  height: ${({ small }) => (small ? "40px" : "64px")};
  border: 2px solid ${OUTLINE};
  border-radius: 999px;
  overflow: hidden;
  background: #eee;
  flex: 0 0 auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 640px) {
    width: ${({ small }) => (small ? "36px" : "56px")};
    height: ${({ small }) => (small ? "36px" : "56px")};
  }
`;

export const ItemInfo = styled.div`
  display: flex;
  flex: 1; /* allow unread badge to sit at the right */
  min-width: 0; /* enable ellipsis */
  flex-direction: column;

  strong {
    line-height: 1.1;
  }
  small {
    color: ${MUTED};
  }
`;

export const Preview = styled.div`
  font-size: 0.85rem;
  color: #444;
  margin-top: 0.1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;

  @media (max-width: 640px) {
    max-width: 160px;
    font-size: 0.8rem;
  }
`;

export const UnreadBadge = styled.span`
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: ${DANGER};
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${OUTLINE};
  box-shadow: 2px 2px ${SHADOW};
  margin-left: 8px;

  @media (max-width: 640px) {
    min-width: 18px;
    height: 18px;
    font-size: 11px;
    line-height: 18px;
    margin-left: 6px;
  }
`;

/* ========== Chat area (right column) ========== */

export const ChatBox = styled.div`
  border: 2px solid ${OUTLINE};
  border-radius: ${RADIUS};
  height: 460px;
  padding: 0.75rem;
  overflow-y: auto;
  background: ${SOFT_BG};
  margin-top: 0.75rem;
  box-shadow: 4px 4px ${SHADOW};

  /* On small screens, try to use more vertical space */
  @media (max-width: 900px) {
    height: 55vh;
  }
  @media (max-width: 640px) {
    /* Use most of the viewport minus headers + input */
    height: calc(100vh - 300px);
    max-height: 70vh;
    box-shadow: 3px 3px ${SHADOW};
  }
`;

export const Bubble = styled.div<{ $me?: boolean }>`
  max-width: 80%;
  margin: 0.45rem 0;
  padding: 0.55rem 0.7rem;
  border-radius: ${RADIUS};
  background: ${({ $me }) => ($me ? ACCENT : BG)};
  color: ${({ $me }) => ($me ? "#fff" : INK)};
  border: 2px solid ${OUTLINE};
  box-shadow: 4px 4px ${SHADOW};
  margin-left: ${({ $me }) => ($me ? "auto" : "0")};

  p {
    margin: 0 0 0.18rem 0;
    word-wrap: break-word;
    overflow-wrap: anywhere;
  }

  time {
    font-size: 0.75rem;
    color: ${({ $me }) => ($me ? "#ddd" : MUTED)};
  }

  @media (max-width: 640px) {
    max-width: 88%;
    padding: 0.5rem 0.6rem;
    box-shadow: 3px 3px ${SHADOW};
  }
`;

/* ========== Input row ========== */

export const ChatInputRow = styled.form`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;

  @media (max-width: 640px) {
    gap: 0.4rem;
  }
`;

export const Input = styled.input`
  flex: 1;
  padding: 0.65rem 0.8rem;
  border-radius: ${RADIUS};
  border: 2px solid ${OUTLINE};
  font-family: "Sora", sans-serif;
  background: ${BG};
  box-shadow: 3px 3px ${SHADOW};
  transition: transform 0.04s ease;

  &:focus {
    outline: none;
    transform: translate(-1px, -1px);
  }

  @media (max-width: 640px) {
    padding: 0.6rem 0.7rem;
    font-size: 0.95rem;
  }
`;

export const PrimaryButton = styled.button<{ disabled?: boolean }>`
  background: ${({ disabled }) => (disabled ? "#777" : ACCENT)};
  color: #fff;
  border: 2px solid ${OUTLINE};
  padding: 0.65rem 1.2rem;
  border-radius: ${RADIUS};
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  font-family: "Sora", sans-serif;
  box-shadow: 4px 4px ${SHADOW};
  transition: transform 0.04s ease, background 0.12s ease;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#777" : "#333")};
    transform: ${({ disabled }) =>
      disabled ? "none" : "translate(-1px, -1px)"};
  }

  &:active {
    transform: translate(0, 0);
  }

  @media (max-width: 640px) {
    padding: 0.6rem 0.9rem;
    box-shadow: 3px 3px ${SHADOW};
  }
`;

export const Empty = styled.div`
  margin: 1rem 0;
  color: ${MUTED};
`;

/* ========== Status badges ========== */

export const OnlineDot = styled.span<{ $on?: boolean }>`
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-left: 6px;
  border-radius: 999px;
  background: ${({ $on }) => ($on ? "#2ecc71" : "#bbb")};
  border: 2px solid ${OUTLINE};
  box-shadow: 2px 2px ${SHADOW};

  @media (max-width: 640px) {
    width: 7px;
    height: 7px;
    margin-left: 5px;
  }
`;

export const PartnerWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: ${INK};

  span {
    white-space: nowrap;
    max-width: 420px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (max-width: 640px) {
    gap: 6px;

    span {
      max-width: 60vw;
    }
  }
`;

/* ========== Typing indicator ========== */

export const TypingBar = styled.div`
  min-height: 24px;
  display: flex;
  align-items: center;
  padding: 4px 2px 0 2px;
`;

export const TypingPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 2px solid ${OUTLINE};
  border-radius: 999px;
  background: ${BG};
  color: #555;
  font-size: 0.9rem;
  box-shadow: 2px 2px ${SHADOW};

  @media (max-width: 640px) {
    font-size: 0.85rem;
    padding: 3px 9px;
  }
`;

export const Dots = styled.span`
  display: inline-flex;
  gap: 4px;
`;

export const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #999;
  display: inline-block;
  animation: blink 1.2s infinite ease-in-out;

  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation-delay: 0.4s;
  }

  @keyframes blink {
    0%,
    80%,
    100% {
      opacity: 0.2;
      transform: translateY(0);
    }
    40% {
      opacity: 1;
      transform: translateY(-1px);
    }
  }
`;

/* ========== Dev simulator UI ========== */

export const DevToolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 2px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
`;

export const DevButton = styled.button`
  background: #f4f4f4;
  border: 2px dashed ${OUTLINE};
  color: ${INK};
  padding: 4px 8px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 2px 2px ${SHADOW};
  transition: transform 0.04s ease;

  &:hover {
    background: #eee;
    transform: translate(-1px, -1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 640px) {
    padding: 4px 6px;
    font-size: 0.9rem;
  }
`;

export const DevHint = styled.span`
  color: #777;
  font-size: 0.85rem;

  code {
    background: #f6f6f6;
    border: 1px solid #eee;
    border-radius: 6px;
    padding: 1px 6px;
  }

  @media (max-width: 640px) {
    font-size: 0.8rem;
  }
`;
