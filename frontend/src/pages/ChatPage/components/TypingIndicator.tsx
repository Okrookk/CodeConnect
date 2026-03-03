import React from "react";
import { TypingBar, TypingPill, Dots, Dot } from "../styles";

interface Props {
  show: boolean;
  name: string;
}

const TypingIndicator: React.FC<Props> = ({ show, name }) => {
  return (
    <TypingBar aria-live="polite" aria-atomic="true">
      {show && (
        <TypingPill>
          <span>{name} is typing</span>
          <Dots>
            <Dot />
            <Dot />
            <Dot />
          </Dots>
        </TypingPill>
      )}
    </TypingBar>
  );
};

export default TypingIndicator;
