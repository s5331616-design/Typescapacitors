import Constants from "expo-constants";
import { Platform } from "react-native";

// Reserved managed-storage URL returned by image generation; it resolves from the app origin on Web.
const GENERATED_HERO_PATH = "/manus-storage/async-images/xPXuRS064lLjfhVYGHX3Zy/image-2.webp";

const GENERATED_ICON_PATH = "/manus-storage/async-images/xPXuRS064lLjfhVYGHX3Zy/image-1.webp";

const GENERATED_TYPE_PHOTO_PATHS: Record<string, string> = {
  aluminum: "/manus-storage/async-images/EskauHhnWrv3BrjNwFwdUO/image-1.webp",
  tantalum: "/manus-storage/async-images/EskauHhnWrv3BrjNwFwdUO/image-2.webp",
  // C0G and X7R MLCCs may look identical; the dielectric class is not visible externally.
  ceramic: "/manus-storage/async-images/EskauHhnWrv3BrjNwFwdUO/image-3.webp",
  film: "/manus-storage/async-images/EskauHhnWrv3BrjNwFwdUO/image-5.webp",
  super: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-1.webp",
};

const GENERATED_OPERATION_PATHS: Record<string, string> = {
  aluminum: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-2.webp",
  tantalum: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-3.webp",
  c0g: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-4.webp",
  x7r: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-5.webp",
  ceramic: "/manus-storage/async-images/vGUxBQzeUzjOtlEdfaVKzB/image-4.webp",
  film: "/manus-storage/async-images/580COOa5t6utrStk0FkLoR/image-1.webp",
  super: "/manus-storage/async-images/580COOa5t6utrStk0FkLoR/image-2.webp",
};

function resolveGeneratedPath(path: string): string | undefined {
  if (Platform.OS === "web") return path;
  const apiBaseUrl = (Constants.expoConfig?.extra as { apiBaseUrl?: string } | undefined)?.apiBaseUrl;
  if (!apiBaseUrl) return undefined;
  return `${apiBaseUrl.replace(/\/$/, "")}${path}`;
}

export function capacitorTypePhotoUri(kind: string): string | undefined {
  const path = GENERATED_TYPE_PHOTO_PATHS[kind];
  return path ? resolveGeneratedPath(path) : undefined;
}

export function capacitorOperationUri(kind: string): string | undefined {
  const path = GENERATED_OPERATION_PATHS[kind];
  return path ? resolveGeneratedPath(path) : undefined;
}

export function capacitorHeroUri(): string | undefined {
  return resolveGeneratedPath(GENERATED_HERO_PATH);
}

export function capacitorIconUri(): string | undefined {
  return resolveGeneratedPath(GENERATED_ICON_PATH);
}
