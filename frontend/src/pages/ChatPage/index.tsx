import React from "react";
import {
  PageWrapper,
  Main,
  TitleRow,
  ErrorText,
  Layout,
  ConnectionsCard,
  ChatCard,
  HeaderRow,
  ChatBox,
  ChatInputRow,
  Input,
  PrimaryButton,
  PartnerWrap,
  OnlineDot,
  Empty,
} from "./styles";

import ConnectionsList from "./components/ConnectionsList";
import ChatMessageList from "./components/ChatMessageList";
import TypingIndicator from "./components/TypingIndicator";
import DevSimulator from "./components/DevSimulator";
import { DEBUG_SIMULATOR } from "./constants";
import useChat from "./hooks/useChat";

const ChatPage: React.FC = () => {
  const {
    error,
    sortedConnections,
    findPerson,
    selectedChatId,
    selectChat,
    lastPreview,
    onlineUsers,
    unreadById,

    currentChatMessages,
    chatBoxRef,

    draft,
    setDraft,
    sendChat,

    partner,
    partnerLabel,
    partnerOnline,
    partnerIsTyping,

    signalTypingKeystroke,
    stopTypingNow,

    hasMoreMessages,
    loadingPage,
    loadMore,

    // simulator
    simulateTyping,
    simulateStopTyping,
    simulateIncomingMessage,
    simulateIncomingToOther,
  } = useChat();

  return (
    <PageWrapper>
      <Main>
        <TitleRow>
          <h1>Chat</h1>
          {error && <ErrorText>{error}</ErrorText>}
        </TitleRow>

        <Layout>
          <ConnectionsCard>
            <HeaderRow>
              <h2>Connections</h2>
            </HeaderRow>

            {sortedConnections.length === 0 ? (
              <Empty>No connections yet.</Empty>
            ) : (
              <ConnectionsList
                ids={sortedConnections}
                findPerson={findPerson}
                lastPreview={lastPreview}
                onlineUsers={onlineUsers}
                selectedId={selectedChatId}
                onSelect={selectChat}
                unreadById={unreadById}
              />
            )}
          </ConnectionsCard>

          <ChatCard>
            <HeaderRow>
              <h2>Conversation</h2>
              <PartnerWrap
                title={partner ? (partnerOnline ? "Online" : "Offline") : ""}
              >
                <OnlineDot $on={partnerOnline} />
                <span>{partnerLabel}</span>
              </PartnerWrap>
            </HeaderRow>

            <ChatBox ref={chatBoxRef}>
              {selectedChatId ? (
                <>
                  {hasMoreMessages && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        margin: "6px 0 10px",
                      }}
                    >
                      <PrimaryButton
                        type="button"
                        onClick={loadMore}
                        disabled={loadingPage}
                      >
                        {loadingPage ? "Loading…" : "Load earlier messages"}
                      </PrimaryButton>
                    </div>
                  )}

                  {currentChatMessages.length > 0 ? (
                    <ChatMessageList messages={currentChatMessages} />
                  ) : (
                    <Empty>Say hi 👋</Empty>
                  )}
                </>
              ) : (
                <Empty>Select a connection to start chatting</Empty>
              )}
            </ChatBox>

            <TypingIndicator
              show={partnerIsTyping}
              name={partner?.first_name || "Partner"}
            />

            {DEBUG_SIMULATOR && (
              <DevSimulator
                enabled
                selectedChatId={selectedChatId}
                onTyping={simulateTyping}
                onStopTyping={simulateStopTyping}
                onIncomingMsg={simulateIncomingMessage}
                onIncomingToOther={simulateIncomingToOther}
              />
            )}

            <ChatInputRow
              onSubmit={(e) => {
                e.preventDefault();
                const txt = draft.trim();
                if (!txt) return;
                sendChat(txt);
                setDraft("");
              }}
            >
              <Input
                name="msg"
                placeholder="Type a message…"
                disabled={!selectedChatId}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  signalTypingKeystroke();
                }}
                onBlur={() => stopTypingNow()}
              />
              <PrimaryButton type="submit" disabled={!selectedChatId}>
                Send
              </PrimaryButton>
            </ChatInputRow>
          </ChatCard>
        </Layout>
      </Main>
    </PageWrapper>
  );
};

export default ChatPage;
