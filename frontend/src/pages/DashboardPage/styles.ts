import styled from "styled-components";
import { CONTROL_HEIGHT } from "./constants";
import { NoticeKind } from "./types";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;
export const MainContent = styled.section`
  flex: 1;
  padding: 2rem;
  font-family: "Sora", sans-serif;
  text-align: center;
`;
export const SplitLayout = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 2rem;
  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;
export const DashboardCard = styled.div`
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  padding: 2rem;
  width: 95%;
  max-width: 520px;
  box-shadow: 8px 8px #000;
  text-align: left;
  label:not(.btn) {
    font-weight: bold;
    margin-top: 1rem;
    display: block;
  }
  h2 {
    margin: 0.5rem 0 1rem 0;
  }
`;
export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  h2 {
    margin: 0;
  }
`;
export const Actions = styled.div`
  display: flex;
  align-items: center;
  button {
    background: #000;
    color: #fff;
    padding: 0.4rem 0.9rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
      background: #333;
    }
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`;
export const FooterRow = styled.div`
  margin-top: 1rem;
  button {
    background: #000;
    color: #fff;
    padding: 0.6rem 1.2rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
      background: #333;
    }
  }
`;
export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 95%;
  max-width: 420px;
`;
export const SideSection = styled.section`
  background: #fff;
  border: 2px solid #444;
  border-radius: 12px;
  padding: 1.5rem 1.5rem 1.75rem;
  width: 100%;
  box-shadow: 8px 8px #000;
  text-align: left;
  label {
    font-weight: bold;
    display: block;
    margin-top: 1rem;
  }
  input {
    width: 95%;
    margin: 0.4rem 0 1rem;
    padding: 0.5rem;
    border-radius: 5px;
    border: 1px solid #aaa;
  }
`;
export const SectionHeader = styled.div`
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  h3,
  h2 {
    margin: 0;
  }
`;
export const ProfilePicRow = styled.div<{ $cols: 1 | 2 }>`
  display: grid;
  grid-template-columns: ${({ $cols }) =>
    $cols === 2 ? "repeat(2,minmax(0,120px))" : "minmax(0,120px)"};
  gap: 1rem;
  justify-content: center;
  justify-items: center;
  align-items: end;
  margin-bottom: 0.75rem;
`;
export const ProfilePicWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  .profile-pic {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #222;
  }
`;
export const Caption = styled.span`
  margin-top: 0.35rem;
  font-size: 0.8rem;
  font-family: "Sora", sans-serif;
  color: #444;
`;
export const Input = styled.input`
  width: 95%;
  margin: 0.4rem 0 1rem;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 5px;
`;
export const NumberInput = styled.input`
  width: 160px;
  margin: 0.4rem 0 0.25rem;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`;
export const SmallNumberInput = styled(NumberInput)`
  width: 100px;
  margin: 0;
`;
export const Spacer = styled.span`
  display: inline-block;
  width: 0.5rem;
`;
export const ErrorMessage = styled.div`
  color: red;
  margin-top: 1rem;
`;
export const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0 1.5rem;
`;
export const Tag = styled.div<{ $selected: boolean; $editable: boolean }>`
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: ${({ $editable }) => ($editable ? "pointer" : "default")};
  border: 2px solid ${({ $selected }) => ($selected ? "#000" : "#ccc")};
  background: ${({ $selected }) => ($selected ? "#000" : "#fff")};
  color: ${({ $selected }) => ($selected ? "#fff" : "#333")};
  transition: all 0.2s ease;
  &:hover {
    opacity: ${({ $editable }) => ($editable ? 0.8 : 1)};
  }
`;
export const InlineRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  button {
    background: #000;
    color: #fff;
    padding: 0.5rem 0.9rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    &:hover:not(:disabled) {
      background: #333;
    }
  }
`;
export const SmallText = styled.span`
  font-size: 0.85rem;
  font-family: "Sora", sans-serif;
  color: #555;
`;
export const Note = styled.div`
  margin-top: 0.4rem;
  font-size: 0.9rem;
  color: #333;
`;
export const UploadBlock = styled.div`
  --action-w: 120px;
  margin: 1rem 0 1.5rem;
  border: 2px solid #222;
  border-radius: 12px;
  padding: 1rem;
  background: #fff;
  box-shadow: 6px 6px #000;
`;

export const UploadHeader = styled.div`
  --h: ${CONTROL_HEIGHT};
  display: flex;
  align-items: center;
  justify-content: space-between;

  h3 {
    margin: 0 0 0.75rem 0;
  }

  .btn {
    appearance: none;
    font-weight: 600;
    font-size: 0.9rem;
    padding: 0 0.9rem;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    height: var(--h);
    min-width: var(--action-w);
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }

  .danger {
    background: #ffecec;
    color: #b00000;
    border: 1px solid #e5b3b3;
  }
  .danger:hover:enabled {
    background: #ffd9d9;
  }
  .danger:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const HiddenFileInput = styled.input`
  display: none;
`;
export const UploadControls = styled.div`
  --h: ${CONTROL_HEIGHT};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: nowrap;
  & > * {
    height: var(--h);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
  label.btn,
  button.btn {
    appearance: none;
    font-weight: 600;
    font-size: 0.9rem;
    padding: 0 0.9rem;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    min-width: 120px;
    white-space: nowrap;
  }
  .primary {
    background: #000;
    color: #fff;
  }
  .primary:not(:disabled):hover {
    background: #333;
  }
  .primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .subtle {
    background: #f4f4f4;
    color: #222;
    border: 1px solid #ccc;
    min-width: 80px;
  }
  .subtle:hover:enabled {
    background: #ececec;
  }
`;
export const FileName = styled.span<{ "data-empty"?: boolean }>`
  height: ${CONTROL_HEIGHT};
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 2px dashed #aaa;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${({ "data-empty": e }) => (e ? "#888" : "#222")};
  background: #fff;
`;
export const LabelRow = styled.div`
  margin-top: 1rem;
  font-weight: bold;
`;
export const WeightsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.5rem 0.5rem;
  align-items: center;
  margin-top: 0.75rem;
`;
export const WeightsRow = styled.div`
  display: contents;
  label {
    margin: 0;
    font-weight: 600;
  }
`;
export const WeightsFooter = styled.div`
  margin-top: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;
export const SumChip = styled.span<{ "data-ok"?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
  border: 2px solid ${({ "data-ok": ok }) => (ok ? "#0a0" : "#b00")};
  color: ${({ "data-ok": ok }) => (ok ? "#0a0" : "#b00")};
  background: #fff;
`;
export const BlackButton = styled.button`
  background: #000;
  color: #fff;
  padding: 0.4rem 0.9rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background: #333;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
export const Divider = styled.hr`
  margin: 0.9rem 0;
  border: none;
  border-top: 1px dashed #bbb;
`;
export const FilterRow = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.5rem;
  label {
    margin: 0;
    font-weight: 600;
    line-height: 1.2;
    word-break: break-word;
  }
`;
export const Segmented = styled.div`
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  width: 112px;
  height: 32px;
  border: 2px solid #222;
  border-radius: 999px;
  overflow: hidden;
  background: #fff;
`;
export const SegBtn = styled.button`
  appearance: none;
  border: none;
  margin: 0;
  padding: 0;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  background: #fff;
  color: #222;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, color 0.15s ease;
  &[data-active="true"] {
    background: #000;
    color: #fff;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: 3px solid rgba(0, 0, 0, 0.12);
    outline-offset: 2px;
  }
`;
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: grid;
  place-items: center;
  z-index: 1000;
`;
export const ModalCard = styled.div<{ $kind: NoticeKind }>`
  width: min(92vw, 480px);
  background: #fff;
  border: 2px solid #222;
  border-radius: 12px;
  box-shadow: 12px 12px #000;
  padding: 1rem 1rem 0.9rem;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    border-radius: 10px 10px 0 0;
    background: ${({ $kind }) =>
      $kind === "success" ? "#22aa22" : $kind === "error" ? "#cc2222" : "#222"};
  }
`;
export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 800;
  font-family: "Sora", sans-serif;
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
`;
export const CloseBtn = styled.button`
  appearance: none;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.25rem 0.6rem;
  font-weight: 700;
  cursor: pointer;
  &:hover {
    background: #333;
  }
`;
export const ModalBody = styled.div`
  white-space: pre-wrap;
  font-size: 0.95rem;
  font-family: "Sora", sans-serif;
  line-height: 1.35;
  margin: 0.25rem 0 0.9rem 0;
`;
export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
`;
