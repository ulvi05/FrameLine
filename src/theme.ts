import { createTheme, type MantineColorsTuple } from "@mantine/core";

const dark: MantineColorsTuple = [
  "#ececf1",
  "#c4c4cc",
  "#9a9aa6",
  "#6b6b78",
  "#2e2e3a",
  "#24242e",
  "#16161d",
  "#0b0b0f",
  "#08080b",
  "#050507",
];

export const theme = createTheme({
  primaryColor: "red",
  primaryShade: 7,
  colors: { dark },
  fontFamily: "Inter, system-ui, sans-serif",
  headings: { fontFamily: "Inter, system-ui, sans-serif", fontWeight: "800" },
  defaultRadius: "md",
  cursorType: "pointer",
});
