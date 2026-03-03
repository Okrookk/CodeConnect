import React, { useEffect } from "react";
import { DevToolbar, DevButton, DevHint } from "../styles";

interface Props {
  enabled: boolean;
  selectedChatId: number | null;
  onTyping: () => void;
  onStopTyping: () => void;
  onIncomingMsg: () => void;
  onIncomingToOther?: () => void; // NEW
}

const DevSimulator: React.FC<Props> = ({
  enabled,
  selectedChatId,
  onTyping,
  onStopTyping,
  onIncomingMsg,
  onIncomingToOther,
}) => {
  useEffect(() => {
    if (!enabled) return;
    (window as any).chatDebug = {
      simulateTyping: onTyping,
      simulateStopTyping: onStopTyping,
      simulateIncomingMessage: onIncomingMsg,
      simulateIncomingToOther: onIncomingToOther,
    };
    return () => {
      if ((window as any).chatDebug) delete (window as any).chatDebug;
    };
  }, [enabled, onTyping, onStopTyping, onIncomingMsg, onIncomingToOther]);

  if (!enabled) return null;

  return (
    <DevToolbar>
      <DevButton
        type="button"
        disabled={!selectedChatId}
        onClick={onTyping}
        title="Simulate 'typing' from partner"
      >
        ▶︎ Simulate typing
      </DevButton>
      <DevButton
        type="button"
        disabled={!selectedChatId}
        onClick={onStopTyping}
        title="Simulate 'stop_typing' from partner"
      >
        ■ Stop typing
      </DevButton>
      <DevButton
        type="button"
        disabled={!selectedChatId}
        onClick={onIncomingMsg}
        title="Simulate incoming message from the current partner"
      >
        ✉︎ Incoming here
      </DevButton>
      <DevButton
        type="button"
        onClick={onIncomingToOther}
        title="Simulate incoming message to another chat (increments unread)"
      >
        ✉︎ Incoming to other (unread)
      </DevButton>
      <DevHint>
        console: <code>chatDebug.simulateIncomingToOther()</code>
      </DevHint>
    </DevToolbar>
  );
};

export default DevSimulator;
