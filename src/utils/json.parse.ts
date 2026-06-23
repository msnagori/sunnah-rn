export const safeJsonParse = (candidate: string): unknown => {
  if (typeof candidate === "number" || typeof candidate === "boolean") {
    return candidate;
  }

  let parsedJson = null;

  try {
    parsedJson = JSON.parse(candidate) as unknown;
  } catch (err) {}

  return parsedJson ?? candidate;
};
