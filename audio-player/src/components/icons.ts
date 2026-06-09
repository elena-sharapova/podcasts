import { svg } from "redom";

type IconProps = {
  className?: string;
  filled?: boolean;
};

type SvgAttrs = Record<string, string | boolean>;

const svgAttrs = (className: string | undefined, attrs: SvgAttrs): SvgAttrs =>
  className ? { ...attrs, class: className } : attrs;

export const iconSearch = ({ className }: IconProps = {}) =>
  svg("svg.search-icon", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M10.5 3a7.5 7.5 0 105.293 13.18l3.62 3.62-1.06 1.06-3.62-3.62A7.5 7.5 0 0010.5 3zm0 2a5.5 5.5 0 110 11 5.5 5.5 0 010-11z",
    fill: "currentColor",
  }));

export const iconNote = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M12 3v10.55A4 4 0 1014 17V7h4V3h-6z",
    fill: "currentColor",
  }));

export const iconHeart = ({ className, filled = false }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M12 21s-6.716-4.392-9.193-7.74C.57 10.57 1.03 6.9 3.73 5.08 6.1 3.5 8.94 4.2 12 7.1c3.06-2.9 5.9-3.6 8.27-2.02 2.7 1.82 3.16 5.49 1.923 8.18C18.716 16.608 12 21 12 21z",
    fill: filled ? "currentColor" : "none",
    stroke: "currentColor",
    "stroke-width": "1.8",
  }));

export const iconCalendar = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "16",
    height: "16",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M7 2v2H5a2 2 0 00-2 2v12a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2v2H9V2H7zm12 8H5v8h14v-8z",
    fill: "currentColor",
  }));

export const iconClock = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "16",
    height: "16",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M12 2a10 10 0 100 20 10 10 0 000-20zm1 5v5.25l4.5 2.67-.75 1.23L11 13V7h2z",
    fill: "currentColor",
  }));

export const iconMore = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }),
  svg("circle", { cx: "5", cy: "12", r: "2", fill: "currentColor" }),
  svg("circle", { cx: "12", cy: "12", r: "2", fill: "currentColor" }),
  svg("circle", { cx: "19", cy: "12", r: "2", fill: "currentColor" }));

export const iconPlay = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "22",
    height: "22",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M8 5v14l11-7z",
    fill: "currentColor",
  }));

export const iconPause = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "22",
    height: "22",
    "aria-hidden": "true",
  }),
  svg("rect", { x: "6", y: "5", width: "4", height: "14", fill: "currentColor" }),
  svg("rect", { x: "14", y: "5", width: "4", height: "14", fill: "currentColor" }));

export const iconPrev = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }),
  svg("path", { d: "M6 6h2v12H6zm4.5 6l8.5 6V6z", fill: "currentColor" }));

export const iconNext = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }),
  svg("path", { d: "M16 18h2V6h-2zm-11-6l8.5-6v12z", fill: "currentColor" }));

export const iconShuffle = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
    fill: "currentColor",
  }));

export const iconRepeat = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M7 7h8v3l4-4-4-4v3H5v6h2V7zm10 10H9v-3l-4 4 4 4v-3h10v-6h-2v4z",
    fill: "currentColor",
  }));

export const iconVolume = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z",
    fill: "currentColor",
  }));

export const iconChevron = ({ className }: IconProps = {}) =>
  svg("svg", svgAttrs(className, {
    viewBox: "0 0 24 24",
    width: "14",
    height: "14",
    "aria-hidden": "true",
  }), svg("path", {
    d: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
    fill: "currentColor",
  }));

export const iconLogo = () =>
  svg("svg.sidebar__logo-icon", {
    viewBox: "0 0 32 32",
    width: "28",
    height: "28",
    "aria-hidden": "true",
  },
  svg("rect", { x: "4", y: "8", width: "6", height: "16", rx: "2", fill: "#FF4F01" }),
  svg("path", {
    d: "M12 16 L26 8 V24 Z",
    fill: "#FF4F01",
  }));
