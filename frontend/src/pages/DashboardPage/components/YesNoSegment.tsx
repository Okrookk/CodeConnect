import React from "react";
import { Segmented, SegBtn } from "../styles";

type YesNoProps = {
  id?: string;
  value: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
};

const YesNoSegment: React.FC<YesNoProps> = ({
  id,
  value,
  onChange,
  disabled,
}) => (
  <Segmented role="group" aria-label="Yes or No" id={id}>
    <SegBtn
      type="button"
      data-active={!value}
      aria-pressed={!value}
      onClick={() => onChange(false)}
      disabled={disabled}
    >
      No
    </SegBtn>
    <SegBtn
      type="button"
      data-active={value}
      aria-pressed={value}
      onClick={() => onChange(true)}
      disabled={disabled}
    >
      Yes
    </SegBtn>
  </Segmented>
);

export default YesNoSegment;
