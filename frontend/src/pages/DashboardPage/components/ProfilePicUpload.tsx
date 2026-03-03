import React from "react";
import {
  Caption,
  HiddenFileInput,
  ProfilePicRow,
  ProfilePicWrapper,
  UploadBlock,
  UploadControls,
  UploadHeader,
  FileName,
} from "../styles";

type Props = {
  profilePicSrc: string;
  twoPics: boolean;
  previewUrl: string | null;
  selectedFileName: string | null;
  isUploading: boolean;
  canDelete: boolean;
  isDeleting: boolean;
  onDelete: () => void;

  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

const ProfilePicUpload: React.FC<Props> = ({
  profilePicSrc,
  twoPics,
  previewUrl,
  selectedFileName,
  isUploading,
  canDelete,
  isDeleting,
  onDelete,
  onFileChange,
  onClear,
  onSubmit,
}) => (
  <>
    <ProfilePicRow $cols={twoPics ? 2 : 1}>
      <ProfilePicWrapper title="Current profile picture">
        <img
          src={profilePicSrc}
          alt="Current profile"
          className="profile-pic"
        />
        <Caption>Current</Caption>
      </ProfilePicWrapper>

      {twoPics && (
        <ProfilePicWrapper title="New picture preview">
          <img src={previewUrl!} alt="New preview" className="profile-pic" />
          <Caption>Preview</Caption>
        </ProfilePicWrapper>
      )}
    </ProfilePicRow>

    <UploadBlock>
      <UploadHeader>
        <h3>Upload New Profile Picture</h3>

        <div>
          <button
            type="button"
            className="btn subtle"
            title="Delete current picture"
            onClick={onDelete}
            disabled={!canDelete || isUploading || isDeleting}
            aria-disabled={!canDelete || isUploading || isDeleting}
          >
            {isDeleting ? "Deleting…" : "Delete current"}
          </button>
        </div>
      </UploadHeader>

      <form id="profilePicForm" onSubmit={onSubmit}>
        <HiddenFileInput
          id="profilePicInput"
          type="file"
          accept="image/*"
          onChange={onFileChange}
        />

        <UploadControls>
          <label htmlFor="profilePicInput" className="btn primary">
            Choose Image
          </label>

          <FileName
            className="chip"
            title={selectedFileName || "No file"}
            data-empty={!selectedFileName}
          >
            {selectedFileName || "No file :("}
          </FileName>

          <button
            type="button"
            className="btn subtle"
            onClick={onClear}
            disabled={!selectedFileName}
          >
            Clear
          </button>
          <button
            type="submit"
            className="btn primary"
            disabled={!selectedFileName || isUploading}
          >
            {isUploading ? "Uploading…" : "Upload"}
          </button>
        </UploadControls>
      </form>
    </UploadBlock>
  </>
);

export default ProfilePicUpload;
