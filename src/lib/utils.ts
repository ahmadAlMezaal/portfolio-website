export const getBasePath = (): string => {
  return process.env.NEXT_PUBLIC_BASE_PATH || "";
};

export const isExternalUrl = (path: string): boolean => {
  return /^https?:\/\//i.test(path);
};

export const assetPath = (path: string): string => {
  if (isExternalUrl(path)) {
    return path;
  }
  const basePath = getBasePath();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalizedPath}`;
};

export const isTyping = (target: EventTarget | null): boolean => {
  const node = target as HTMLElement | null;
  return (
    !!node &&
    (node.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(node.tagName))
  );
};

export const isCvAvailable = (): boolean => {
  return process.env.NEXT_PUBLIC_CV_AVAILABLE !== "false";
};
