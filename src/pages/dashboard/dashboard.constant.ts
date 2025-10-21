import { TPresetKey } from "./dashboard.types";

export const COLORS: string[] = [
    "#A4E5A8",
    "#F59E8B",
    "#F5C16C",
    "#A3D3F4",
    "#7E9CF2",
    "#BDAEF2",
    "#D2D4DA",
];


export const PRESET_OPTIONS: { label: string; value: TPresetKey }[] = [
    { label: "Yesterday", value: "yesterday" },
    { label: "7 Days", value: "7d" },
    { label: "30 Days", value: "30d" },
    { label: "Custom", value: "custom" },
];