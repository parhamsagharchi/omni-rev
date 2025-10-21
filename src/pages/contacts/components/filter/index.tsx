import { Input, Select, Tag, Button, Tooltip } from "antd";
import { EContactStatus } from "@/stores/services/contacts/contacts.enum";
import { TContactsFilters } from "../../contacts.types";

export default function ContactsFilters({ ctrl }: TContactsFilters) {
  const { state, dispatch, debouncedSetQuery, markets, marketsLoading, total } =
    ctrl;
  const { q, status, market } = state;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold">
        Contacts <span className="text-gray-400">({total})</span>
      </h1>

      <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row md:items-center">
        <div className="w-full md:w-[280px]">
          <Input
            allowClear
            size="large"
            placeholder="Contact name"
            defaultValue={q}
            onChange={(e) => debouncedSetQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          {status && (
            <Tag
              color="green"
              className="!px-3 !py-2 text-[13px]"
              closable
              onClose={(e) => {
                e.preventDefault();
                dispatch({ type: "SET_STATUS", payload: undefined });
              }}
            >
              Status: {status[0].toUpperCase() + status.slice(1)}
            </Tag>
          )}
        </div>

        <div className="w-full md:w-[220px]">
          <Select
            size="large"
            className="w-full"
            placeholder="Market"
            loading={marketsLoading}
            value={market}
            onChange={(val) => dispatch({ type: "SET_MARKET", payload: val })}
            options={[
              { label: "All markets", value: "all" },
              ...markets.map((m) => ({ label: m, value: m })),
            ]}
            showSearch
            optionFilterProp="label"
          />
        </div>

        <div className="flex gap-2">
          <Tooltip title="Filter Customer">
            <Button
              size="large"
              onClick={() =>
                dispatch({
                  type: "SET_STATUS",
                  payload: EContactStatus.Customer,
                })
              }
            >
              Customer
            </Button>
          </Tooltip>
          <Tooltip title="Filter Potential">
            <Button
              size="large"
              onClick={() =>
                dispatch({
                  type: "SET_STATUS",
                  payload: EContactStatus.Potential,
                })
              }
            >
              Potential
            </Button>
          </Tooltip>
          <Tooltip title="Filter Lapsed">
            <Button
              size="large"
              onClick={() =>
                dispatch({ type: "SET_STATUS", payload: EContactStatus.Lapsed })
              }
            >
              Lapsed
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
