const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const MAX_AVATAR_BYTES = 2.5 * 1024 * 1024; // 2.5 MB
const TARGET_SIZE_PX = 320;

export type AvatarProcessResult =
  | { ok: true; dataUrl: string }
  | { ok: false; error: string };

/**
 * Validates image type & size and center-crops/downscales to a 320x320 JPEG
 * Data URL so uploaded photos fit safely inside browser LocalStorage limits.
 */
export async function processAvatarFile(
  file: File
): Promise<AvatarProcessResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return {
      ok: false,
      error: 'Please upload a JPG, PNG, or WebP image file.',
    };
  }

  if (file.size > MAX_AVATAR_BYTES) {
    return {
      ok: false,
      error:
        'Image is larger than 2.5 MB. Please choose a smaller photo for LocalStorage persistence.',
    };
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  }).catch(() => null);

  if (!rawDataUrl) {
    return {
      ok: false,
      error: 'Could not read the selected image. Please try another file.',
    };
  }

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Invalid image data'));
      image.src = rawDataUrl;
    });

    const side = Math.min(img.width, img.height);
    const offsetX = Math.max(0, Math.floor((img.width - side) / 2));
    const offsetY = Math.max(0, Math.floor((img.height - side) / 2));

    const canvas = document.createElement('canvas');
    canvas.width = TARGET_SIZE_PX;
    canvas.height = TARGET_SIZE_PX;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return {
        ok: true,
        dataUrl: rawDataUrl,
      };
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, TARGET_SIZE_PX, TARGET_SIZE_PX);
    ctx.drawImage(
      img,
      offsetX,
      offsetY,
      side,
      side,
      0,
      0,
      TARGET_SIZE_PX,
      TARGET_SIZE_PX
    );

    const compressed = canvas.toDataURL('image/jpeg', 0.84);
    if (compressed.length > 220_000) {
      return {
        ok: true,
        dataUrl: canvas.toDataURL('image/jpeg', 0.68),
      };
    }

    return { ok: true, dataUrl: compressed };
  } catch {
    return {
      ok: false,
      error: 'Could not process image file. Please try a different JPG or PNG.',
    };
  }
}
