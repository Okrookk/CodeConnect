import React from "react";
import Footer from "../../components/Footer"; // adjust if needed
import { useDashboard } from "./hooks/useDashboard";
import { api } from "./utils/api";
import { demoStore } from "./utils/demo";
import { forwardGeocode } from "./utils/geocode";
import {
  DashboardCard,
  ErrorMessage,
  FooterRow,
  Input,
  InlineRow,
  LabelRow,
  MainContent,
  Note,
  NumberInput,
  PageWrapper,
  RightColumn,
  SectionHeader,
  Actions,
  Spacer,
  SmallText,
  SplitLayout,
  Tag,
  TagContainer,
} from "./styles";
import ProfilePicUpload from "./components/ProfilePicUpload";
import RecommendationWeights from "./components/RecommendationWeights";
import EditPersonal from "./components/EditPersonal";
import CredentialsForm from "./components/CredentialsForm";
import NoticeModal from "./components/NoticeModal";
import { DEMO_MODE } from "./constants";

const DashboardPage: React.FC = () => {
  const { state, actions } = useDashboard();
  const {
    me,
    profile,
    bio,
    weights,
    error,
    isEditingMain,
    isEditingPersonal,
    isEditingCreds,
    isEditingWeights,
    credEmail,
    credCurrentPwd,
    credNewPwd,
    geoBusy,
    geoMsg,
    coordsText,
    notice,
    selectedFileName,
    previewUrl,
    isUploading,
    profilePicSrc,
    twoPics,
    weightSum,
    TECHS,
    LEVELS,
    INTERESTS_PRESET,
    LOOKING_FOR_PRESET,
  } = state;
  const {
    setProfile,
    setBio,
    setWeights,
    setIsEditingMain,
    setIsEditingPersonal,
    setIsEditingCreds,
    setIsEditingWeights,
    setCredEmail,
    setCredCurrentPwd,
    setCredNewPwd,
    resetDemo,
    handleSaveMain,
    handleSavePersonal,
    handleSaveCreds,
    handleSaveWeights,
    handleAutoBalance,
    handleFindMyLocation,
    handleFileChange,
    clearSelection,
    handleProfilePicUpload,
    setGeoMsg,
    show,
    hide,
  } = actions;

  if (!me || !profile || !bio || !weights) {
    return (
      <PageWrapper>
        <MainContent>
          <h1>Welcome to your Dashboard</h1>
          <p>Loading…</p>
        </MainContent>
        <Footer />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <MainContent>
        <h1>Welcome to your Dashboard</h1>
        <SmallText style={{ marginTop: "-0.5rem", marginBottom: "1rem" }}>
          Logged in as{" "}
          <strong>{state.authEmail || state.credEmail || "unknown"}</strong>
        </SmallText>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <SplitLayout>
          <DashboardCard>
            <SectionHeader>
              <h2>Profile & Bio</h2>
              <Actions>
                {!isEditingMain ? (
                  <button onClick={() => setIsEditingMain(true)}>Edit</button>
                ) : (
                  <>
                    <button onClick={handleSaveMain}>Save</button>
                    <Spacer />
                    <button onClick={() => setIsEditingMain(false)}>
                      Cancel
                    </button>
                  </>
                )}
              </Actions>
            </SectionHeader>
            <ProfilePicUpload
              profilePicSrc={profilePicSrc}
              twoPics={twoPics}
              previewUrl={previewUrl}
              selectedFileName={selectedFileName}
              isUploading={isUploading}
              canDelete={state.canDeletePic}
              isDeleting={state.isDeletingPic}
              onDelete={actions.handleDeleteProfilePic}
              onFileChange={handleFileChange}
              onClear={clearSelection}
              onSubmit={handleProfilePicUpload}
            />

            <h2 style={{ textAlign: "center", marginTop: ".5rem" }}>
              {me.name}
            </h2>

            <label>About:</label>
            <Input
              value={profile.about_me}
              onChange={(e) =>
                setProfile({ ...profile, about_me: e.target.value })
              }
              disabled={!isEditingMain}
            />

            <label>Tech Stack:</label>
            <TagContainer>
              {TECHS.map((tech) => (
                <Tag
                  key={tech}
                  $selected={bio.tech_stacks.includes(tech)}
                  $editable={isEditingMain}
                  onClick={() => {
                    if (!isEditingMain) return;
                    const exists = bio.tech_stacks.includes(tech);
                    const updated = exists
                      ? bio.tech_stacks.filter((t) => t !== tech)
                      : [...bio.tech_stacks, tech];
                    const next = { ...bio, tech_stacks: updated };
                    setBio(next);
                    if (DEMO_MODE)
                      localStorage.setItem("demo.bio", JSON.stringify(next));
                  }}
                >
                  {tech}
                </Tag>
              ))}
            </TagContainer>

            <label>Primary Programming Language:</label>
            <TagContainer>
              {TECHS.map((tech) => (
                <Tag
                  key={`${tech}_prim`}
                  $selected={bio.prim_prog_lang === tech}
                  $editable={isEditingMain}
                  onClick={() => {
                    if (!isEditingMain) return;
                    const next = { ...bio, prim_prog_lang: tech };
                    setBio(next);
                    if (DEMO_MODE)
                      localStorage.setItem("demo.bio", JSON.stringify(next));
                  }}
                >
                  {tech}
                </Tag>
              ))}
            </TagContainer>

            <label>Experience Level:</label>
            <TagContainer>
              {LEVELS.map((level) => (
                <Tag
                  key={level}
                  $selected={bio.experience_level === level}
                  $editable={isEditingMain}
                  onClick={() => {
                    if (!isEditingMain) return;
                    const next = { ...bio, experience_level: level };
                    setBio(next);
                    if (DEMO_MODE)
                      localStorage.setItem("demo.bio", JSON.stringify(next));
                  }}
                >
                  {level}
                </Tag>
              ))}
            </TagContainer>

            <label>Interests:</label>
            <TagContainer>
              {INTERESTS_PRESET.map((interest) => (
                <Tag
                  key={interest}
                  $selected={bio.interests.includes(interest)}
                  $editable={isEditingMain}
                  onClick={() => {
                    if (!isEditingMain) return;
                    const exists = bio.interests.includes(interest);
                    const updated = exists
                      ? bio.interests.filter((i) => i !== interest)
                      : [...bio.interests, interest];
                    const next = {
                      ...bio,
                      interests: Array.from(new Set(updated)),
                    };
                    setBio(next);
                    if (DEMO_MODE)
                      localStorage.setItem("demo.bio", JSON.stringify(next));
                  }}
                >
                  {interest}
                </Tag>
              ))}
            </TagContainer>

            <label>Looking For:</label>
            <TagContainer>
              {LOOKING_FOR_PRESET.map((lf) => (
                <Tag
                  key={lf}
                  $selected={bio.looking_for.includes(lf)}
                  $editable={isEditingMain}
                  onClick={() => {
                    if (!isEditingMain) return;
                    const exists = bio.looking_for.includes(lf);
                    const updated = exists
                      ? bio.looking_for.filter((v) => v !== lf)
                      : [...bio.looking_for, lf];
                    const next = {
                      ...bio,
                      looking_for: Array.from(new Set(updated)),
                    };
                    setBio(next);
                    if (DEMO_MODE)
                      localStorage.setItem("demo.bio", JSON.stringify(next));
                  }}
                >
                  {lf}
                </Tag>
              ))}
            </TagContainer>

            <label>Location:</label>
            <Input
              value={bio.location}
              onChange={(e) => setBio({ ...bio, location: e.target.value })}
              disabled={!isEditingMain}
              onBlur={async () => {
                if (bio.location && isEditingMain) {
                  try {
                    // Try to geocode the location to get coordinates
                    let lat = bio.latitude || 0;
                    let lon = bio.longitude || 0;

                    try {
                      const coords = await forwardGeocode(bio.location);
                      if (coords) {
                        lat = coords.lat;
                        lon = coords.lon;
                        // Update bio with new coordinates
                        const updatedBio = {
                          ...bio,
                          latitude: lat,
                          longitude: lon,
                        };
                        setBio(updatedBio);

                        if (DEMO_MODE) {
                          demoStore.save({ bio: updatedBio });
                          setGeoMsg(
                            `Saved locally: ${bio.location} (${lat.toFixed(
                              4
                            )}, ${lon.toFixed(4)})`
                          );
                          show("Location saved locally (demo).", "success");
                        } else {
                          await api.persistLocation(bio.location, lat, lon);
                          setGeoMsg(
                            `Saved: ${bio.location} (${lat.toFixed(
                              4
                            )}, ${lon.toFixed(4)})`
                          );
                          show("Location updated.", "success");
                        }
                      } else {
                        // Geocoding failed, show warning but don't save
                        setGeoMsg(
                          `Location "${bio.location}" not found. Please check spelling or try a different location.`
                        );
                        show(
                          "Location not found. Please check spelling.",
                          "error"
                        );
                      }
                    } catch (geocodeError) {
                      console.warn("Geocoding failed:", geocodeError);
                      // Geocoding failed, show warning but don't save
                      setGeoMsg(
                        `Location "${bio.location}" not found. Please check spelling or try a different location.`
                      );
                      show(
                        "Location not found. Please check spelling.",
                        "error"
                      );
                    }
                  } catch (e: any) {
                    show(e?.message || "Failed to save location.", "error");
                  }
                }
              }}
            />

            <InlineRow>
              <button
                type="button"
                onClick={handleFindMyLocation}
                disabled={geoBusy}
              >
                {geoBusy ? "Finding…" : "Find my location"}
              </button>
              {coordsText && <SmallText>Coords: {coordsText}</SmallText>}
            </InlineRow>
            {geoMsg && <Note>{geoMsg}</Note>}

            <div style={{ marginTop: "1rem", fontWeight: 700 }}>
              Search radius (km):
            </div>
            <NumberInput
              type="number"
              min={1}
              max={1000}
              value={bio.max_radius || 50}
              onChange={(e) => {
                const v = Number(e.target.value || 0);
                const next = { ...bio, max_radius: v };
                setBio(next);
                if (DEMO_MODE)
                  localStorage.setItem("demo.bio", JSON.stringify(next));
              }}
              disabled={!isEditingMain}
            />

            <FooterRow>
              <button type="button" onClick={resetDemo}>
                Reset demo
              </button>
            </FooterRow>
          </DashboardCard>

          <RightColumn>
            <RecommendationWeights
              weights={weights}
              setWeights={setWeights}
              isEditing={isEditingWeights}
              onEdit={() => setIsEditingWeights(true)}
              onSave={handleSaveWeights}
              onCancel={() => setIsEditingWeights(false)}
              onAutoBalance={handleAutoBalance}
            />

            <EditPersonal
              profile={profile}
              setProfile={setProfile}
              isEditing={isEditingPersonal}
              onEdit={() => setIsEditingPersonal(true)}
              onSave={handleSavePersonal}
              onCancel={() => setIsEditingPersonal(false)}
            />

            <CredentialsForm
              credEmail={credEmail}
              credCurrentPwd={credCurrentPwd}
              credNewPwd={credNewPwd}
              setCredEmail={setCredEmail}
              setCredCurrentPwd={setCredCurrentPwd}
              setCredNewPwd={setCredNewPwd}
              isEditing={isEditingCreds}
              onEdit={() => setIsEditingCreds(true)}
              onSave={handleSaveCreds}
              onCancel={() => setIsEditingCreds(false)}
            />
          </RightColumn>
        </SplitLayout>
      </MainContent>

      <NoticeModal state={notice} onClose={hide} />
    </PageWrapper>
  );
};

export default DashboardPage;
