import { buildLegacyTheme } from "sanity";

// The same palette as app/globals.css, so the editor feels like part of the
// site rather than a generic tool bolted onto it.
const palette = {
  orange: "#ff4f1f",
  orangeDark: "#e64217",
  ink: "#201b18",
  inkSoft: "#2a2420",
  cream: "#f7f0e7",
  paper: "#fffaf3",
  white: "#ffffff",
  green: "#258b6b",
  red: "#c8392b",
  yellow: "#d98b1f",
};

export const hostdTheme = buildLegacyTheme({
  "--black": palette.ink,
  "--white": palette.white,

  "--gray": "#8a807a",
  "--gray-base": palette.inkSoft,

  "--component-bg": palette.paper,
  "--component-text-color": palette.ink,

  "--brand-primary": palette.orange,

  "--default-button-color": "#8a807a",
  "--default-button-primary-color": palette.orange,
  "--default-button-success-color": palette.green,
  "--default-button-warning-color": palette.yellow,
  "--default-button-danger-color": palette.red,

  "--state-info-color": palette.orange,
  "--state-success-color": palette.green,
  "--state-warning-color": palette.yellow,
  "--state-danger-color": palette.red,

  "--main-navigation-color": palette.ink,
  "--main-navigation-color--inverted": palette.white,

  "--focus-color": palette.orange,
});
