import React from "react";
import { Actions, Input, SectionHeader, SideSection } from "../styles";
import { ProfileData } from "../types";

type Props = {
  profile: ProfileData;
  setProfile: (p: ProfileData) => void;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
};

const EditPersonal: React.FC<Props> = ({
  profile,
  setProfile,
  isEditing,
  onEdit,
  onSave,
  onCancel,
}) => (
  <SideSection>
    <SectionHeader>
      <h2>Edit Personal Information</h2>
      <Actions>
        {!isEditing ? (
          <button onClick={onEdit}>Edit</button>
        ) : (
          <>
            <button onClick={onSave}>Save</button>
            <span style={{ width: 8 }} />
            <button onClick={onCancel}>Cancel</button>
          </>
        )}
      </Actions>
    </SectionHeader>

    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
    >
      <label>First name:</label>
      <Input
        value={profile.first_name}
        onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
        disabled={!isEditing}
      />

      <label>Last name:</label>
      <Input
        value={profile.last_name}
        onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
        disabled={!isEditing}
      />

      <label>Username:</label>
      <Input
        value={profile.username}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        disabled={!isEditing}
      />
    </form>
  </SideSection>
);

export default EditPersonal;
