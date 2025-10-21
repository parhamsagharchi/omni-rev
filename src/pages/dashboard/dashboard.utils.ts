import dayjs, { Dayjs } from "dayjs";
import { TPresetKey } from "./dashboard.types";

export const computeRange = (preset: TPresetKey): [Dayjs, Dayjs] => {
    const todayEnd = dayjs().endOf("day");

    switch (preset) {
        case "yesterday": {
            const y = dayjs().subtract(1, "day");
            return [y.startOf("day"), y.endOf("day")];
        }
        case "7d":
            return [dayjs().subtract(6, "day").startOf("day"), todayEnd];
        case "30d":
            return [dayjs().subtract(29, "day").startOf("day"), todayEnd];
        default:
            return [dayjs().startOf("day"), todayEnd];
    }
};

export const currency = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
        n
    );


export const sanitizeParams = <T extends Record<string, any>>(p: T) => {
    const entries = Object.entries(p).filter(([k, v]) => {
        if (v === undefined || v === null || v === "") return false;
        if (k === "market" && v === "all") return false;
        return true;
    });
    return Object.fromEntries(entries) as Partial<T>;
};