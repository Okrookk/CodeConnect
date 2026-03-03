import { useEffect, useMemo, useState } from "react";
import {
  DEMO_MODE,
  INTERESTS_PRESET,
  LEVELS,
  LOOKING_FOR_PRESET,
  TECHS,
} from "../constants";
import { api } from "../utils/api";
import { demoStore } from "../utils/demo";
import { clamp01, format2, round2, withinTolerance } from "../utils/format";
import { fileToDataURL, resolveProfilePicSrc } from "../utils/image";
import {
  getBrowserLocation,
  reverseGeocode,
  forwardGeocode,
} from "../utils/geocode";
import { isValidEmail } from "../utils/validate";
import resizeImageFile from "../../../components/ResizeImageFile"; // adjust if your structure differs
import {
  BioData,
  MeData,
  NoticeKind,
  NoticeState,
  ProfileData,
  RecWeightsData,
} from "../types";

// Local type for settings payload (no more Record<string, any>)
type UpdateSettingsPayload = {
  password: string;
  new_email?: string;
  new_password?: string;
};

export function useDashboard() {
  const [me, setMe] = useState<MeData | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [bio, setBio] = useState<BioData | null>(null);
  const [weights, setWeights] = useState<RecWeightsData | null>(null);
  const [error, setError] = useState("");

  const [isEditingMain, setIsEditingMain] = useState(false);
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingCreds, setIsEditingCreds] = useState(false);
  const [isEditingWeights, setIsEditingWeights] = useState(false);

  const [credEmail, setCredEmail] = useState("");
  const [credCurrentPwd, setCredCurrentPwd] = useState("");
  const [credNewPwd, setCredNewPwd] = useState("");

  const [geoBusy, setGeoBusy] = useState(false);
  const [geoMsg, setGeoMsg] = useState<string>("");

  const [notice, setNotice] = useState<NoticeState>({
    open: false,
    message: "",
    kind: "info",
  });
  const show = (message: string, kind: NoticeKind = "info", title?: string) =>
    setNotice({ open: true, message, kind, title });
  const hide = () => setNotice((n) => ({ ...n, open: false }));

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // deletion loading flag
  const [isDeletingPic, setIsDeletingPic] = useState(false);

  // store/display authenticated email (works in both modes)
  const EMAIL_KEY = DEMO_MODE ? "demo.auth.email" : "auth.email";
  const [authEmail, setAuthEmail] = useState<string>(() => {
    return localStorage.getItem(EMAIL_KEY) || "";
  });

  useEffect(() => {
    const run = async () => {
      if (DEMO_MODE) {
        const seeded = demoStore.load();
        setMe(seeded.me);
        setProfile(seeded.profile);
        setBio(seeded.bio);
        setWeights({
          ...seeded.weights,
          location_weight: round2(seeded.weights.location_weight),
          tech_weight: round2(seeded.weights.tech_weight),
          interest_weight: round2(seeded.weights.interest_weight),
          looking_for_weight: round2(seeded.weights.looking_for_weight),
        });
        // ensure we have a visible demo email
        const maybeDemoEmail =
          localStorage.getItem("demo.auth.email") || "maria@example.com";
        localStorage.setItem("demo.auth.email", maybeDemoEmail);
        setAuthEmail(maybeDemoEmail);

        setError("Demo mode: showing local dummy data.");
        return;
      }

      try {
        const all = await api.fetchAll();
        setMe(all.me);
        setProfile(all.profile);
        setBio(all.bio);
        setWeights({
          ...all.weights,
          location_weight: round2(all.weights.location_weight),
          tech_weight: round2(all.weights.tech_weight),
          interest_weight: round2(all.weights.interest_weight),
          looking_for_weight: round2(all.weights.looking_for_weight),
        });
        setAuthEmail(localStorage.getItem("auth.email") || "");
        setError("");
      } catch (err: any) {
        // if unauthorized, do not fall back to demo in live mode
        const status = err?.status ?? err?.response?.status;
        if (!DEMO_MODE && (status === 401 || status === 403)) {
          setError("Unauthorized. Please log in.");
          show("Please log in to access the dashboard.", "error");
          // Hard redirect to avoid rendering the page
          window.location.href = "/login";
          return;
        }
        // Otherwise, allow demo fallback only for network/server issues
        setError("Live data unavailable (check backend).");
        const seeded = demoStore.load();
        setMe(seeded.me);
        setProfile(seeded.profile);
        setBio(seeded.bio);
        setWeights(seeded.weights);
        const maybeDemoEmail =
          localStorage.getItem("demo.auth.email") || "maria@example.com";
        localStorage.setItem("demo.auth.email", maybeDemoEmail);
        setAuthEmail(maybeDemoEmail);

        show("Live backend unreachable. Using demo data.", "info");
      }
    };
    run();

    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetDemo = () => {
    const seeded = demoStore.reset();
    setMe(seeded.me);
    setProfile(seeded.profile);
    setBio(seeded.bio);
    setWeights(seeded.weights);
    setCredEmail("");
    setCredCurrentPwd("");
    setCredNewPwd("");
    setIsEditingMain(false);
    setIsEditingPersonal(false);
    setIsEditingCreds(false);
    setIsEditingWeights(false);
    setGeoMsg("");
    setError("");
    // refresh demo email after reset
    const maybeDemoEmail =
      localStorage.getItem("demo.auth.email") || "maria@example.com";
    localStorage.setItem("demo.auth.email", maybeDemoEmail);
    setAuthEmail(maybeDemoEmail);

    show("Demo reset to defaults.", "success");
  };

  const displayNameFromProfile = (p: ProfileData) => {
    const fn = (p.first_name || "").trim();
    const ln = (p.last_name || "").trim();
    const full = [fn, ln].filter(Boolean).join(" ");
    return full || p.username || "Anonymous";
  };

  const handleSaveMain = async () => {
    if (!profile || !bio) return;
    if (DEMO_MODE) {
      demoStore.save({ profile, bio });
      setIsEditingMain(false);
      show("Profile & bio saved (demo).", "success");
      return;
    }
    try {
      await Promise.all([
        api.updateProfile({
          first_name: profile.first_name,
          last_name: profile.last_name,
          username: profile.username,
          about_me: profile.about_me,
        }),
        api.updateBio(bio),
      ]);
      setIsEditingMain(false);
      show("Profile & Bio updated.", "success");
    } catch (e: any) {
      show(e?.message || "Failed to save changes", "error");
    }
  };

  const handleSavePersonal = async () => {
    if (!profile || !me) return;
    const nextMe: MeData = { ...me, name: displayNameFromProfile(profile) };
    if (DEMO_MODE) {
      demoStore.save({ profile, me: nextMe });
      setMe(nextMe);
      setIsEditingPersonal(false);
      show("Personal info saved (demo).", "success");
      return;
    }
    try {
      await api.updateProfile({
        first_name: profile.first_name,
        last_name: profile.last_name,
        username: profile.username,
        about_me: profile.about_me,
      });
      setMe(nextMe);
      setIsEditingPersonal(false);
      show("Personal info updated!", "success");
    } catch (e: any) {
      show(e?.message || "Failed to save personal info", "error");
    }
  };

  const handleSaveCreds = async () => {
    if (DEMO_MODE) {
      // update the demo email immediately so header reflects it
      if (credEmail) {
        const next = credEmail.trim().toLowerCase();
        localStorage.setItem("demo.auth.email", next);
        setAuthEmail(next);
      }
      setIsEditingCreds(false);
      show(
        `Demo:
Email: ${credEmail}
Current: ${credCurrentPwd}
New: ${credNewPwd}`,
        "info",
        "Credentials (Demo)"
      );
      // clear inputs
      setCredEmail("");
      setCredCurrentPwd("");
      setCredNewPwd("");
      return;
    }

    if (!credCurrentPwd) {
      show("Current password is required.", "error");
      return;
    }
    if (!credEmail && !credNewPwd) {
      show("Provide at least a new email or a new password.", "error");
      return;
    }
    if (credEmail && !isValidEmail(credEmail.trim().toLowerCase())) {
      show("New email format looks invalid.", "error");
      return;
    }
    if (credNewPwd && credNewPwd.length < 6) {
      show("New password must be at least 6 characters.", "error");
      return;
    }
    try {
      const body: UpdateSettingsPayload = {
        password: credCurrentPwd,
        ...(credEmail ? { new_email: credEmail.trim().toLowerCase() } : {}),
        ...(credNewPwd ? { new_password: credNewPwd } : {}),
      };
      await api.updateSettings(body);

      // Keep displayed email in sync if the user changed it
      if (credEmail) {
        const next = credEmail.trim().toLowerCase();
        localStorage.setItem("auth.email", next);
        setAuthEmail(next);
      }

      show("Account settings updated successfully.", "success");
      setIsEditingCreds(false);
      setCredEmail("");
      setCredCurrentPwd("");
      setCredNewPwd("");
    } catch (e: any) {
      show(e?.message || "Failed to update account settings.", "error");
    }
  };

  const handleSaveWeights = async () => {
    if (!weights) return;
    const fixed: RecWeightsData = {
      ...weights,
      location_weight: round2(
        Math.max(0, Math.min(1, weights.location_weight))
      ),
      tech_weight: round2(Math.max(0, Math.min(1, weights.tech_weight))),
      interest_weight: round2(
        Math.max(0, Math.min(1, weights.interest_weight))
      ),
      looking_for_weight: round2(
        Math.max(0, Math.min(1, weights.looking_for_weight))
      ),
    };
    const s =
      fixed.location_weight +
      fixed.tech_weight +
      fixed.interest_weight +
      fixed.looking_for_weight;
    if (!withinTolerance(s, 1, 1e-3)) {
      show(
        `Weights must sum to 1.00. Current sum: ${format2(s)}.
Use "Auto-balance" or adjust manually.`,
        "error",
        "Invalid weights"
      );
      return;
    }
    if (DEMO_MODE) {
      setWeights(fixed);
      demoStore.save({ weights: fixed });
      setIsEditingWeights(false);
      show("Recommendation weights saved (demo).", "success");
      return;
    }
    try {
      const updated = await api.updateWeights(fixed);
      setWeights({
        ...fixed,
        location_weight: round2(updated.location_weight),
        tech_weight: round2(updated.tech_weight),
        interest_weight: round2(updated.interest_weight),
        looking_for_weight: round2(updated.looking_for_weight),
      });
      setIsEditingWeights(false);
      show("Recommendation weights updated.", "success");
    } catch (e: any) {
      show(e?.message || "Failed to update recommendation weights.", "error");
    }
  };

  const handleAutoBalance = () => {
    if (!weights) return;

    // taking non-negative values, compute sum
    const vals = [
      Math.max(0, Number(weights.location_weight) || 0),
      Math.max(0, Number(weights.tech_weight) || 0),
      Math.max(0, Number(weights.interest_weight) || 0),
      Math.max(0, Number(weights.looking_for_weight) || 0),
    ];
    const sum = vals.reduce((a, b) => a + b, 0);

    // normalizing or split equally if sum is zero
    let norm = sum > 0 ? vals.map((v) => v / sum) : [0.25, 0.25, 0.25, 0.25];

    // rounding to 2 decimals while forcing exact 1.00 total:
    //    - convert to integer "cents" via floor
    //    - distribute remaining cents to the largest fractional parts
    const centsRaw = norm.map((v) => v * 100);
    const floors = centsRaw.map((c) => Math.floor(c));
    let remainder = 100 - floors.reduce((a, b) => a + b, 0);

    const order = centsRaw
      .map((c, i) => ({ i, frac: c - Math.floor(c) }))
      .sort((a, b) => b.frac - a.frac)
      .map((x) => x.i);

    for (let k = 0; k < remainder; k++) {
      floors[order[k % order.length]] += 1;
    }

    const final = floors.map((c) => c / 100);

    const next: RecWeightsData = {
      ...weights,
      location_weight: final[0],
      tech_weight: final[1],
      interest_weight: final[2],
      looking_for_weight: final[3],
    };

    setWeights(next);
    if (DEMO_MODE) demoStore.save({ weights: next });
  };

  const handleFindMyLocation = async () => {
    if (!bio) return;
    setGeoBusy(true);
    setGeoMsg("Finding your location…");
    try {
      // Always use GPS for "Find my location" button
      const gpsResult = await getBrowserLocation();
      const lat = gpsResult.lat;
      const lon = gpsResult.lon;
      setGeoMsg("Found coordinates. Resolving city name…");
      const city = await reverseGeocode(lat, lon);

      const next: BioData = {
        ...bio,
        location: city || bio.location,
        latitude: lat,
        longitude: lon,
      };
      setBio(next);
      if (DEMO_MODE) {
        demoStore.save({ bio: next });
        setGeoMsg(
          `Saved locally: ${next.location} (${lat.toFixed(4)}, ${lon.toFixed(
            4
          )})`
        );
        show("Location saved locally (demo).", "success");
      } else {
        await api.persistLocation(next.location, lat, lon);
        setGeoMsg(
          `Saved: ${next.location} (${lat.toFixed(4)}, ${lon.toFixed(4)})`
        );
        show("Location updated.", "success");
      }
    } catch (e: any) {
      setGeoMsg(e?.message || "Failed to get your location.");
      show(e?.message || "Failed to get your location.", "error");
    } finally {
      setGeoBusy(false);
    }
  };

  const coordsText = useMemo(
    () =>
      bio?.latitude == null || bio?.longitude == null
        ? ""
        : `${bio.latitude.toFixed(4)}, ${bio.longitude.toFixed(4)}`,
    [bio?.latitude, bio?.longitude]
  );

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
        setError("Please select a valid image file.");
        return;
      }
      const resized = await resizeImageFile(
        file,
        200,
        file.type === "image/png" ? "image/png" : "image/jpeg",
        0.85
      );
      setSelectedFile(resized);
      setSelectedFileName(resized.name || file.name);
      const url = URL.createObjectURL(resized);
      setPreviewUrl(url);
      setError("");
    } catch {
      setError("Failed to process image");
    }
  };

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl]
  );

  const clearSelection = () => {
    setSelectedFile(null);
    setSelectedFileName(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    const input = document.getElementById(
      "profilePicInput"
    ) as HTMLInputElement | null;
    if (input) input.value = "";
  };

  const handleProfilePicUpload = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!selectedFile || !profile) return;
    if (DEMO_MODE) {
      try {
        const dataUrl = await fileToDataURL(selectedFile);
        const next = { ...profile, profile_pic: dataUrl };
        setProfile(next);
        demoStore.save({ profile: next });
        clearSelection();
        show("Profile picture updated locally (demo).", "success");
        setError("");
        return;
      } catch {
        setError("Failed to save demo picture.");
        show("Failed to save demo picture.", "error");
        return;
      }
    }
    try {
      setIsUploading(true);
      const { url, message } = await api.uploadProfilePic(selectedFile);
      const next = { ...profile, profile_pic: String(url) };
      setProfile(next);
      show(message, "success");
      clearSelection();
    } catch (err: any) {
      setError(err.message);
      show(err.message || "Upload failed.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteProfilePic = async () => {
    if (!profile) return;

    if (DEMO_MODE) {
      const next = { ...profile, profile_pic: "" };
      setProfile(next);
      demoStore.save({ profile: next });
      clearSelection();
      show("Profile picture removed (demo).", "success");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      show("Not authenticated. Please log in again.", "error");
      window.location.href = "/login";
      return;
    }

    try {
      setIsDeletingPic(true);
      const res = await fetch("/api/me/profile/pic", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });
      const body = await (async () => {
        try {
          return await res.json();
        } catch {
          return {};
        }
      })();

      if (!res.ok) {
        const msg =
          (body as any).error ||
          (body as any).message ||
          `Failed to delete profile picture (${res.status}).`;
        throw new Error(msg);
      }

      const next = { ...profile, profile_pic: "" };
      setProfile(next);
      clearSelection();
      show((body as any).message || "Profile picture deleted.", "success");
    } catch (e: any) {
      show(e?.message || "Failed to delete profile picture.", "error");
    } finally {
      setIsDeletingPic(false);
    }
  };

  const profilePicSrc = resolveProfilePicSrc(profile?.profile_pic);
  const twoPics = Boolean(previewUrl);
  const canDeletePic = useMemo(
    () => Boolean(profile?.profile_pic && String(profile.profile_pic).trim()),
    [profile?.profile_pic]
  );

  const weightSum =
    (weights?.location_weight || 0) +
    (weights?.tech_weight || 0) +
    (weights?.interest_weight || 0) +
    (weights?.looking_for_weight || 0);

  return {
    state: {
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
      isDeletingPic,
      canDeletePic,

      profilePicSrc,
      twoPics,
      weightSum,
      TECHS,
      LEVELS,
      INTERESTS_PRESET,
      LOOKING_FOR_PRESET,
      DEMO_MODE,

      // NEW
      authEmail,
    },
    actions: {
      setProfile: (p: ProfileData) => setProfile(p),
      setBio: (b: BioData) => setBio(b),
      setWeights: (w: RecWeightsData) => setWeights(w),
      setIsEditingMain,
      setIsEditingPersonal,
      setIsEditingCreds,
      setIsEditingWeights,
      setCredEmail,
      setCredCurrentPwd,
      setCredNewPwd,
      setGeoMsg,
      show,
      hide,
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
      handleDeleteProfilePic,
    },
  };
}
