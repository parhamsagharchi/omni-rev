import { IRespContacts } from "@/stores/services/contacts/contacts.types";
import { Dayjs } from "dayjs";

export type TPresetKey = "yesterday" | "7d" | "30d" | "custom";
export interface IDashboardFiltersValue {
    preset: TPresetKey;
    range: [Dayjs, Dayjs];
    market: string | "all";
}
export type TPieDatum = { name: string; value: number; percent: string };
export type TRow = { key: string; name: string; sales: number };

export type TDashboardTable = { data: TRow[] };
export type IDashboardPie = { data: TPieDatum[]; height?: number };
export type IDashboardSummary = { data?: IRespContacts; isLoading?: boolean; };
export type TDashboardFilter = {
    onChange?: (v: IDashboardFiltersValue) => void;
};
