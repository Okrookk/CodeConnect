export default async function resizeImageFile(
  file: File,
  maxSize = 200,
  outputType = "image/jpeg",
  quality = 0.8
): Promise<File> {
  // Load image
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    image.src = url;
  });

  // Calculate target dimensions preserving aspect ratio
  const { width: w, height: h } = img;
  if (w <= maxSize && h <= maxSize) return file; // no resize needed

  const aspect = w / h;
  let targetW = w;
  let targetH = h;
  if (aspect > 1) {
    // landscape
    targetW = maxSize;
    targetH = Math.round(maxSize / aspect);
  } else {
    // portrait or square
    targetH = maxSize;
    targetW = Math.round(maxSize * aspect);
  }

  // Draw to canvas
  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  // Optional: improve quality for downscaling
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, targetW, targetH);

  // Convert canvas to Blob, then to File
  const blob: Blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b as Blob), outputType, quality)
  );

  const newFile = new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", {
    type: outputType,
  });
  return newFile;
}
