import type { IMaybe } from "~/types";
import { maxWord } from "./stringHelpers";

/**
 * @function generateImageOption
 * @description generate an image option for react-image-crop
 */
export const generateImageOption = (
  selectedFile: File,
  useSmallerCompression = true
) => {
  const imageSize =
    selectedFile.size > 500_000
      ? selectedFile.size * 0.6
      : selectedFile.size * 0.8;
  const imageSize2 = useSmallerCompression
    ? Math.min(imageSize, 1024)
    : Math.min(imageSize, 900);

  return {
    useWebWorker: true,
    maxWidthOrHeight: imageSize2 || useSmallerCompression ? 400 : 700,
    maxSizeMB: useSmallerCompression ? 0.5 : 1,
    maxIteration: 10,
  };
};

/**
 * @function dataURItoBlob
 * @description convert a dataURI to a blob
 */

export const dataURItoBlob = (
  dataURI: string,
  fileName = "filename.png"
): Blob => {
  const byteString = atob(dataURI.split(",")[1]);
  const mimeString = dataURI.split(",")[0].split(":")[1].split(";")[0];
  const arrayBuffer = new ArrayBuffer(byteString.length);
  const uint8Array = new Uint8Array(arrayBuffer);

  for (let i = 0; i < byteString.length; i++) {
    uint8Array[i] = byteString.charCodeAt(i);
  }

  const blob = new Blob([arrayBuffer], { type: mimeString });
  return new File([blob], fileName, { type: mimeString });
};

/**
 * @function getBase64ForUpload
 * @description function to get base64 for upload
 */
export const getBase64ForUpload = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

/**
 * @function getFileNameAndExtension
 * @description function to get the file name and extension
 */
export const getFileNameAndExtension = (
  filePath: IMaybe<string>,
  wordCount = 15
): string => {
  if (!filePath) return `No file path provided`;

  const fileName = filePath.split("/").pop();
  if (!fileName) return `No file path provided`;

  const lastDotIndex = fileName.lastIndexOf(".");
  if (lastDotIndex === -1) return fileName;

  let name = fileName
    .substring(0, lastDotIndex)
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
  name = maxWord(name, wordCount);

  const ext = fileName.substring(lastDotIndex + 1);

  return `${name}.${ext}`;
};
