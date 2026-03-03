import React from "react";
import { Actions, Input, SectionHeader, SideSection, Spacer } from "../styles";

type Props = {
  credEmail: string;
  credCurrentPwd: string;
  credNewPwd: string;
  setCredEmail: (v: string) => void;
  setCredCurrentPwd: (v: string) => void;
  setCredNewPwd: (v: string) => void;
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
};

const CredentialsForm: React.FC<Props> = ({
  credEmail,
  credCurrentPwd,
  credNewPwd,
  setCredEmail,
  setCredCurrentPwd,
  setCredNewPwd,
  isEditing,
  onEdit,
  onSave,
  onCancel,
}) => (
  <SideSection>
    <SectionHeader>
      <h2>Edit Email or Password</h2>
      <Actions>
        {!isEditing ? (
          <button onClick={onEdit}>Edit</button>
        ) : (
          <>
            <button onClick={onSave}>Save</button>
            <Spacer />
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
      <label>Email:</label>
      <Input
        type="email"
        placeholder="New Email"
        value={credEmail}
        onChange={(e) => setCredEmail(e.target.value)}
        disabled={!isEditing}
      />

      <label>Current Password:</label>
      <Input
        type="password"
        placeholder="Current (old) Password"
        value={credCurrentPwd}
        onChange={(e) => setCredCurrentPwd(e.target.value)}
        disabled={!isEditing}
      />

      <label>New Password:</label>
      <Input
        type="password"
        placeholder="New Password"
        value={credNewPwd}
        onChange={(e) => setCredNewPwd(e.target.value)}
        disabled={!isEditing}
      />
    </form>
  </SideSection>
);

export default CredentialsForm;
