import { normalize } from "@/utils";

type SizesType = typeof sizes;
export type Sizes = keyof typeof sizes;

export const sizes = {
  size1: 1,
  size2: 2,
  size3: 3,
  size4: 4,
  size5: 5,
  size6: 6,
  size8: 8,
  size10: 10,
  size11: 11,
  size12: 12,
  size13: 13,
  size14: 14,
  size16: 16,
  size15: 15,
  size17: 17,
  size18: 18,
  size20: 20,
  size21: 21,
  size22: 22,
  size24: 24,
  size26: 26,
  size28: 28,
  size30: 30,
  size32: 32,
  size34: 34,
  size36: 36,
  size38: 38,
  size40: 40,
  size42: 42,
  size44: 44,
  size46: 46,
  size48: 48,
  size50: 50,
  size52: 52,
  size54: 54,
  size56: 56,
  size58: 58,
  size60: 60,
  size62: 62,
  size64: 64,
  size68: 68,
  size72: 72,
  size80: 80,
  size86: 86,
  size90: 90,
  size96: 96,
  size98: 98,
  size100: 100,
  size112: 112,
  size124: 124,
  size126: 126,
  size134: 134,
  size144: 144,
  size161: 161,
  size164: 164,
  size174: 174,
  size180: 180,
  size190: 190,
  size200: 200,
  size236: 236,
  size238: 238,
  size320: 320,
  size342: 342,
  size366: 366,
  size384: 384,
};

export const normalizedSizes: SizesType = sizes;
export const normalizedSizesWidth: SizesType = sizes;

for (const size in sizes) {
  if (Object.prototype.hasOwnProperty.call(sizes, size)) {
    normalizedSizes[size as Sizes] = normalize(sizes[size as Sizes], "height");
    normalizedSizesWidth[size as Sizes] = normalize(
      sizes[size as Sizes],
      "width",
    );
  }
}

export const OnboardingHeaderHeight = normalizedSizes.size50;

export const IntroOfferVideoRatio = 1572 / 872;
