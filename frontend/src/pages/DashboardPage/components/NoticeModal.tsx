import React, { useEffect } from "react";
import {
  CloseBtn,
  ModalBody,
  ModalCard,
  ModalFooter,
  ModalHeader,
  Overlay,
  BlackButton,
} from "../styles";
import { NoticeState } from "../types";

const NoticeModal: React.FC<{ state: NoticeState; onClose: () => void }> = ({
  state,
  onClose,
}) => {
  if (!state.open) return null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <Overlay role="dialog" aria-modal="true" onClick={onClose}>
      <ModalCard $kind={state.kind} onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <strong>
            {state.title ??
              (state.kind === "success"
                ? "Success"
                : state.kind === "error"
                ? "Something went wrong"
                : "Notice")}
          </strong>
          <CloseBtn onClick={onClose} aria-label="Close notice">
            ✕
          </CloseBtn>
        </ModalHeader>
        <ModalBody>{state.message}</ModalBody>
        <ModalFooter>
          <BlackButton onClick={onClose}>OK</BlackButton>
        </ModalFooter>
      </ModalCard>
    </Overlay>
  );
};

export default NoticeModal;
