import React from "react";
import { useExplore } from "./hooks/useExplore";
import {
  ErrorText,
  ExploreLayout,
  HeaderRow,
  Main,
  MainCard,
  PageWrapper,
  ResetBtn,
  RightColumn,
  SmallMuted,
  TitleRow,
  Empty,
} from "./styles";
import { ExploreHeroCard } from "./components/ExploreHeroCard";
import { PendingRequests } from "./components/PendingRequests";
import { SentRequests } from "./components/SentRequests";
import { Connections } from "./components/Connections";
import { ProfileModal } from "./components/ProfileModal";
import { DEMO_MODE } from "./constants";

const ExplorePage: React.FC = () => {
  const {
    state: {
      myLocation,
      usingRecs,
      sortedVisible,
      current,
      currentRec,
      currentTier,
      currentDistance,
      errMsg,
      pendingIncoming,
      pendingOutgoingIds,
      connections,
      connIdByUser,
      directory,
      fmtKm,
    },
    actions: {
      onDismiss,
      onConnect,
      acceptIncomingReq,
      rejectIncomingReq,
      disconnectUser,
      resetDemo,
      openProfile,
      closeProfile,
      goToChat,
    },
    modal: { modalPerson, modalTier },
    helpers: { getPerson },
  } = useExplore();

  return (
    <PageWrapper>
      <Main>
        <TitleRow>
          <h1>Explore</h1>
          {DEMO_MODE && (
            <ResetBtn type="button" onClick={resetDemo}>
              Reset Demo
            </ResetBtn>
          )}
          {errMsg && <ErrorText>{errMsg}</ErrorText>}
        </TitleRow>

        <ExploreLayout>
          <MainCard>
            <HeaderRow>
              <h2>
                For You
                {myLocation ? <SmallMuted> • {myLocation}</SmallMuted> : null}
              </h2>
              <SmallMuted>{sortedVisible.length} shown • best first</SmallMuted>
            </HeaderRow>

            {current ? (
              <ExploreHeroCard
                person={current}
                tier={currentTier}
                usingRecs={usingRecs}
                rec={currentRec}
                distanceKm={
                  typeof currentDistance === "number"
                    ? Number(fmtKm(currentDistance))
                    : undefined
                }
                onDismiss={onDismiss}
                onConnect={onConnect}
              />
            ) : (
              <Empty>
                No candidates in your location right now.
                <br />
                Check back later.
              </Empty>
            )}
          </MainCard>

          <RightColumn>
            <PendingRequests
              pendingIncoming={pendingIncoming}
              getPerson={getPerson}
              accept={acceptIncomingReq}
              reject={rejectIncomingReq}
            />

            <SentRequests
              pendingOutgoingIds={pendingOutgoingIds}
              getPerson={getPerson}
              demoMode={DEMO_MODE}
            />

            <Connections
              connections={connections}
              getPerson={getPerson}
              openProfile={openProfile}
              disconnectUser={disconnectUser}
              connIdByUser={connIdByUser}
              demoMode={DEMO_MODE}
            />
          </RightColumn>
        </ExploreLayout>
      </Main>

      {modalPerson && (
        <ProfileModal
          person={modalPerson}
          tier={modalTier}
          onClose={closeProfile}
          onGoToChat={() => goToChat(modalPerson.id)}
        />
      )}
    </PageWrapper>
  );
};

export default ExplorePage;
