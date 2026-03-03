import styled from "styled-components";

/* Page layout */
export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const Main = styled.main`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  h1 {
    margin: 0;
    text-align: left;
  }
`;

export const ErrorText = styled.div`
  color: red;
  margin-left: auto;
`;

export const ResetBtn = styled.button`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.45rem 0.9rem;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Sora", sans-serif;

  &:hover {
    background: #f7f7f7;
  }
`;

export const ExploreLayout = styled.div`
  display: grid;
  gap: 2rem;
  margin-top: 1.5rem;
  grid-template-columns: minmax(360px, 1.2fr) minmax(280px, 0.8fr);

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export const CardBase = styled.section`
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  box-shadow: 8px 8px #000;
  padding: 1.5rem;
`;

export const MainCard = styled(CardBase)``;
export const SideCard = styled(CardBase)``;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2,
  h3 {
    margin: 0;
  }
`;

/* Discover card */
export const DiscoverCard = styled.div`
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 1.25rem;
  margin-top: 0.5rem;
  align-items: center;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const PicLarge = styled.div`
  width: 180px;
  height: 180px;
  border: 3px solid #222;
  border-radius: 16px;
  overflow: hidden;
  background: #fafafa;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const InfoCenter = styled.div`
  text-align: left;

  h3 {
    margin: 0 0 0.25rem 0;
  }
`;

export const Username = styled.span`
  font-weight: 500;
  color: #666;
  font-size: 0.9rem;
`;

export const Meta = styled.div`
  color: #444;
  margin-bottom: 0.25rem;
`;

export const Stacks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.35rem;
`;

export const MiniTag = styled.span`
  border: 1px solid #ccc;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.8rem;
`;

export const Subtle = styled.div`
  margin-top: 0.35rem;
  font-size: 0.8rem;
  color: #666;
`;

export const AboutCenter = styled.p`
  margin: 0.35rem 0 0.25rem 0;
  color: #333;
`;

export const InterestsCenter = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.25rem;
`;

export const Reasons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.25rem;
`;

export const ReasonBadge = styled.span`
  background: #eef6ff;
  border: 1px solid #c9defb;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  color: #2a5ea8;
`;

export const MiniChip = styled.span`
  background: #f2f2f2;
  border: 1px solid #ddd;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.8rem;
`;

export const Muted = styled.span`
  font-size: 0.8rem;
  color: #777;
`;

export const SmallMuted = styled.span`
  font-size: 0.85rem;
  color: #777;
  font-weight: 500;
`;

export const PrivacyHint = styled.div`
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #555;
  background: #fafafa;
  border: 1px dashed #ccc;
  padding: 0.4rem 0.6rem;
  border-radius: 8px;
`;

export const ActionsRowCenter = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`;

export const CirclePrimary = styled.button`
  background: #000;
  color: #fff;
  border: 2px solid #000;
  padding: 0.85rem 1.25rem;
  border-radius: 999px;
  cursor: pointer;
  font-family: "Sora", sans-serif;
  min-width: 140px;
  font-weight: 600;

  &:hover {
    background: #333;
  }
`;

export const CircleGhost = styled.button`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.85rem 1.25rem;
  border-radius: 999px;
  cursor: pointer;
  font-family: "Sora", sans-serif;
  min-width: 140px;
  font-weight: 600;

  &:hover {
    background: #f7f7f7;
  }
`;

export const Empty = styled.div`
  margin: 1rem 0;
  color: #666;
  text-align: center;
`;

/* Lists */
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
  border: 1px solid ${({ $active }) => ($active ? "#000" : "#ddd")};
  border-radius: 12px;
  padding: 0.5rem 0.6rem;
  background: ${({ $active }) => ($active ? "#f2f2f2" : "#fff")};
`;

export const Avatar = styled.div<{ small?: boolean; large?: boolean }>`
  width: ${({ small, large }) => (small ? "40px" : large ? "80px" : "64px")};
  height: ${({ small, large }) => (small ? "40px" : large ? "80px" : "64px")};
  border: 2px solid #222;
  border-radius: 999px;
  overflow: hidden;
  background: #eee;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;

  strong {
    line-height: 1.1;
  }
  small {
    color: #666;
  }
`;

export const RowGap = styled.div`
  flex: 1;
`;

export const MiniPrimary = styled.button<{ disabled?: boolean }>`
  background: ${({ disabled }) => (disabled ? "#aaa" : "#000")};
  color: #fff;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#aaa" : "#333")};
  }
`;

export const MiniGhost = styled.button<{ disabled?: boolean }>`
  background: #fff;
  color: #000;
  border: 2px solid #222;
  padding: 0.35rem 0.75rem;
  border-radius: 10px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#fff" : "#f7f7f7")};
  }
`;

export const MiniDanger = styled.button<{ disabled?: boolean }>`
  background: ${({ disabled }) => (disabled ? "#e0a3a3" : "#b00020")};
  color: #fff;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  font-family: "Sora", sans-serif;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#e0a3a3" : "#cf2f2f")};
  }
`;

export const Badge = styled.span`
  border: 1px solid #bbb;
  border-radius: 999px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  color: #444;
`;

/* Inline previews for list rows */
export const InlinePreview = styled.div`
  margin-top: 0.25rem;
  display: grid;
  gap: 0.25rem;
  font-size: 0.85rem;
  color: #444;
`;

export const InlineStacks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;

  .chip {
    border: 1px solid #ddd;
    border-radius: 999px;
    padding: 0.05rem 0.4rem;
  }
  .muted {
    color: #777;
  }
`;

export const InlineAbout = styled.div`
  color: #555;
`;

/* Modal */
export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(20, 20, 20, 0.5);
`;

export const ModalCard = styled.div`
  position: fixed;
  left: 50%;
  top: 50%;
  width: min(720px, calc(100vw - 40px));
  transform: translate(-50%, -50%);
  background: #fff;
  border: 2px solid #222;
  border-radius: 14px;
  box-shadow: 14px 14px #000;
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #ddd;
  display: flex;
  font-family: "Sora", sans-serif;
  align-items: center;
  justify-content: space-between;
`;

export const ModalBody = styled.div`
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 1rem;
  font-family: "Sora", sans-serif;
  padding: 1rem;
  align-items: start;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const ModalFooter = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
`;

export const CloseX = styled.button`
  all: unset;
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
`;

export const OnlineDot = styled.span<{ $on: boolean }>`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  margin-left: 8px;
  vertical-align: middle;
  background: ${(p) => (p.$on ? "#22c55e" : "#9ca3af")}; /* green / gray */
  border: 1px solid rgba(0,0,0,0.15);
`;
