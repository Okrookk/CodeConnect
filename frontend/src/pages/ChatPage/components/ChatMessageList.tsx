import React from "react";
import { UiMessage } from "../types";
import { Bubble } from "../styles";

interface Props {
  messages: UiMessage[];
}

const fmt = (ts: number) =>
  new Date(ts).toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

const ChatMessageList: React.FC<Props> = ({ messages }) => {
  return (
    <>
      {messages.map((m, idx) => (
        <Bubble key={idx} $me={m.from === "me"}>
          <p>{m.text}</p>
          <time title={new Date(m.ts).toISOString()}>{fmt(m.ts)}</time>
        </Bubble>
      ))}
    </>
  );
};

export default ChatMessageList;
