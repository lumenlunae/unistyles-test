import { StyleSheet } from "react-native-unistyles";

export const appBreakpoints = {
  xs: 0,
  sm: 280 + 1,
  md: 768 + 1,
  // height breakpoints
  short: 350 + 1,
  tall: 820 + 1,
} as const;

type AppBreakPoints = typeof appBreakpoints;

declare module "react-native-unistyles" {
  export interface UnistylesBreakpoints extends AppBreakPoints {}
}

StyleSheet.configure({
  settings: {
    nativeBreakpointsMode: "points",
  },
  breakpoints: appBreakpoints,
});
