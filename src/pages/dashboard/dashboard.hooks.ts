import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";
import type { IRespContacts } from "@/stores/services/contacts/contacts.types";
import { useGetContactsQuery } from "@/stores/services/contacts";
import { useGetMarketsQuery } from "@/stores/services/markets";
import {
    EContactSortBy,
    EContactSortOrder,
} from "@/stores/services/contacts/contacts.enum";
import type {
    IDashboardFiltersValue,
    TPieDatum,
    TPresetKey,
    TRow,
} from "./dashboard.types";
import { computeRange, sanitizeParams } from "./dashboard.utils";
import { useGetCategoriesStatsQuery } from "@/stores/services/categories";

/* --------------------- Summary transform --------------------- */
export function useDashboardSummary(data?: IRespContacts) {
    const rows = data?.data ?? [];

    const { data: categoriesStatsData, isLoading: statsLoading } =
        useGetCategoriesStatsQuery();

    const pieData: TPieDatum[] = useMemo(() => {
        if (!categoriesStatsData) return [];
        return Object.entries(categoriesStatsData).map(([name, pct]) => {
            const n = parseFloat(String(pct).replace("%", "")) || 0;
            return { name, value: n, percent: `${n}%` };
        });
    }, [categoriesStatsData]);

    const topCustomers = useMemo(
        () =>
            rows
                .slice()
                .sort((a, b) => (b.total_order_amount ?? 0) - (a.total_order_amount ?? 0))
                .slice(0, 10)
                .map((r) => ({
                    key: r.id,
                    name: `${r.first_name} ${r.last_name}`.trim() || r.email,
                    sales: r.total_order_amount ?? 0,
                })),
        [rows]
    );

    return {
        pieData,
        topCustomers,
        isPieEmpty: pieData.length === 0,
        isTableEmpty: topCustomers.length === 0,
        statsLoading,
    };
}

/* ------------------- Page data (contacts) -------------------- */
export function useDashboard() {
    const [filters, setFilters] = useState<IDashboardFiltersValue>({
        preset: "7d",
        range: [dayjs().subtract(6, "day").startOf("day"), dayjs().endOf("day")],
        market: "all",
    });

    const params = useMemo(
        () =>
            sanitizeParams({
                created_at_after: filters.range[0].toISOString(),
                created_at_before: filters.range[1].toISOString(),
                market: filters.market,
                sort_by: EContactSortBy.TotalOrderAmount,
                sort_order: EContactSortOrder.Desc,
                page: 1,
                per_page: 50,
            }),
        [filters]
    );

    const {
        data: contactData,
        isLoading: contactIsLoading,
        isFetching: contactIsFetching,
        error: contactError,
    } = useGetContactsQuery(params);

    return {
        filters,
        setFilters,
        params,
        contactData,
        contactIsLoading,
        contactIsFetching,
        contactError,
    };
}

/* --------------- Filter state (URL + markets) ---------------- */
export function useFilterState(onChange?: (v: IDashboardFiltersValue) => void) {
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        data: marketsResp,
        isLoading: marketsLoading,
        isError: marketsError,
    } = useGetMarketsQuery();

    const preset = (searchParams.get("preset") as TPresetKey) || "7d";
    const fromUrl = searchParams.get("from");
    const toUrl = searchParams.get("to");
    const marketFromUrl = searchParams.get("market") || "all";

    const defaultRange = computeRange(preset);
    const range: [Dayjs, Dayjs] =
        fromUrl && toUrl ? [dayjs(fromUrl), dayjs(toUrl)] : defaultRange;

    const marketsList = useMemo(
        () => (Array.isArray(marketsResp) ? marketsResp : ([] as string[])),
        [marketsResp]
    );

    const market =
        marketFromUrl === "all" || marketsList.includes(marketFromUrl)
            ? marketFromUrl
            : "all";

    const marketOptions = useMemo(
        () =>
            [{ label: "All markets", value: "all" }].concat(
                marketsList.map((m) => ({ label: m, value: m }))
            ),
        [marketsList]
    );

    const pushUrl = useCallback(
        (next: IDashboardFiltersValue) => {
            setSearchParams({
                preset: next.preset,
                from: next.range[0].format("YYYY-MM-DD"),
                to: next.range[1].format("YYYY-MM-DD"),
                market: next.market,
            });
        },
        [setSearchParams]
    );

    const emit = useCallback(
        (partial: Partial<IDashboardFiltersValue>) => {
            const merged: IDashboardFiltersValue = {
                preset,
                range,
                market,
                ...partial,
            };
            pushUrl(merged);
            onChange?.(merged);
        },
        [preset, range, market, pushUrl, onChange]
    );

    // seed URL on first mount
    useEffect(() => {
        if (!searchParams.get("preset")) {
            emit({ preset, range, market });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        // current values
        preset,
        range,
        market,

        // markets
        marketOptions,
        marketsLoading,
        marketsError,

        // actions
        emit,
        pushUrl,
    };
}
