// 올리기 전에 휴대폰에서 하는 일: 찍은 날 읽기, 사진 줄이기.

const LONG_SIDE = 1600;

/** JPEG 안에 적힌 찍은 날("YYYY-MM-DD"). 없으면 null. */
export async function readTakenDate(file: File): Promise<string | null> {
  const view = new DataView(await file.slice(0, 256 * 1024).arrayBuffer());
  try {
    if (view.getUint16(0) !== 0xffd8) return null;
    let at = 2;
    while (at + 4 < view.byteLength) {
      const marker = view.getUint16(at);
      // APP1 "Exif"
      if (marker === 0xffe1 && view.getUint32(at + 4) === 0x45786966) return findDate(view, at + 10);
      at += 2 + view.getUint16(at + 2);
    }
  } catch {
    // 망가진 정보는 없는 것으로 본다.
  }
  return null;
}

function findDate(view: DataView, tiff: number): string | null {
  const little = view.getUint16(tiff) === 0x4949;
  const u16 = (at: number) => view.getUint16(at, little);
  const u32 = (at: number) => view.getUint32(at, little);
  const find = (ifd: number, tag: number) => {
    for (let i = 0; i < u16(ifd); i += 1) {
      const entry = ifd + 2 + i * 12;
      if (u16(entry) === tag) return entry;
    }
    return null;
  };
  const exif = find(tiff + u32(tiff + 4), 0x8769);
  if (exif === null) return null;
  const date = find(tiff + u32(exif + 8), 0x9003); // DateTimeOriginal
  if (date === null) return null;
  const start = tiff + u32(date + 8);
  const text = Array.from({ length: 10 }, (_, i) => String.fromCharCode(view.getUint8(start + i))).join("");
  return /^\d{4}:\d{2}:\d{2}$/.test(text) ? text.replaceAll(":", "-") : null;
}

/** 긴 쪽을 1600px 로 줄인 JPEG. 자르지 않는다. 다시 그리므로 위치 정보는 남지 않는다. */
export async function shrink(file: File): Promise<Blob> {
  const image = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, LONG_SIDE / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("사진을 줄이지 못했어요."))), "image/jpeg", 0.85);
  });
}
