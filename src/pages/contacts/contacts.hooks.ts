import { useEffect, useMemo, useReducer } from "react";
import { createSearchParams, useLocation, useNavigate } from "react-router-dom";
import { debounce } from "lodash";
import {
  EContactSortBy,
  EContactSortOrder,
  EContactStatus,
} from "@/stores/services/contacts/contacts.enum";
import { useGetContactsQuery } from "@/stores/services/contacts";
import { useGetMarketsQuery } from "@/stores/services/markets";
import type { IContact } from "@/stores/services/contacts/contacts.types";
import { TState } from "./contacts.types";
import { toEnum } from "./contacts.utils";
import { reducer } from "./contacts.reducers";

export function useContactsController() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const qs = new URLSearchParams(search);

  const initial: TState = {
    page: Number(qs.get("page") || 1),
    perPage: Number(qs.get("per_page") || 10),
    q: qs.get("q") || "",
    status: (qs.get("status") as EContactStatus) || undefined,
    market: qs.get("market") || "all",
    sortBy: toEnum<EContactSortBy>(qs.get("sort_by"), EContactSortBy.CreatedAt),
    sortOrder: toEnum<EContactSortOrder>(
      qs.get("sort_order"),
      EContactSortOrder.Desc
    ),
  };

  const [state, dispatch] = useReducer(reducer, initial);

  const debouncedSetQuery = useMemo(
    () =>
      debounce(
        (value: string) => dispatch({ type: "SET_QUERY", payload: value }),
        400
      ),
    []
  );

  const params = useMemo(
    () => ({
      page: state.page,
      per_page: state.perPage,
      q: state.q || undefined,
      status: state.status,
      market: state.market === "all" ? undefined : state.market,
      sort_by: state.sortBy,
      sort_order: state.sortOrder,
    }),
    [state]
  );

  const { data, isLoading, isFetching } = useGetContactsQuery(params);
  const { data: markets, isLoading: marketsLoading } = useGetMarketsQuery();

  const total = data?.pagination?.total ?? 0;
  const rows: (IContact & { key: string })[] =
    data?.data?.map((c) => ({ ...c, key: c.id })) ?? [];

  useEffect(() => {
    const raw: Record<string, string> = {
      page: String(state.page),
      per_page: String(state.perPage),
      sort_by: state.sortBy,
      sort_order: state.sortOrder,
    };
    if (state.q) raw.q = state.q;
    if (state.status) raw.status = state.status;
    if (state.market && state.market !== "all") raw.market = state.market;

    const nextSearch = createSearchParams(raw).toString();
    if (search.slice(1) !== nextSearch) {
      navigate({ pathname, search: `?${nextSearch}` }, { replace: true });
    }
  }, [state, pathname, search, navigate]);

  const setSort = (
    field: "created_at" | "total_order_amount",
    order: "ascend" | "descend" | null
  ) => {
    const mapField =
      field === "total_order_amount"
        ? EContactSortBy.TotalOrderAmount
        : EContactSortBy.CreatedAt;
    const mapOrder =
      order === "ascend"
        ? EContactSortOrder.Asc
        : order === "descend"
        ? EContactSortOrder.Desc
        : EContactSortOrder.Desc; // default fallback
    dispatch({
      type: "SET_SORT",
      payload: { field: mapField, order: mapOrder },
    });
  };

  const changePage = (page: number, pageSize: number) => {
    if (pageSize !== state.perPage) {
      dispatch({ type: "SET_PER_PAGE", payload: pageSize });
    } else if (page !== state.page) {
      dispatch({ type: "SET_PAGE", payload: page });
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return {
    // data
    rows,
    total,
    loading: isLoading || isFetching,

    // markets
    markets: markets ?? [],
    marketsLoading,

    // state
    state,
    dispatch,

    // actions
    debouncedSetQuery,
    setSort,
    changePage,
  };
}
