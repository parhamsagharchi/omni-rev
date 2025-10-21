import clsx from "clsx";
import { Segmented, DatePicker, Select, Divider } from "antd";
import type { SegmentedValue } from "antd/es/segmented";
import dayjs, { Dayjs } from "dayjs";
import { computeRange } from "../../dashboard.utils";
import { useFilterState } from "../../dashboard.hooks";
import { TDashboardFilter, TPresetKey } from "../../dashboard.types";
import { PRESET_OPTIONS } from "../../dashboard.constant";

const { RangePicker } = DatePicker;

export default function Filter({ onChange }: TDashboardFilter) {
  const {
    preset,
    range,
    market,
    marketOptions,
    marketsLoading,
    marketsError,
    emit,
  } = useFilterState(onChange);

  const onPresetChange = (val: SegmentedValue) => {
    const p = val as TPresetKey;
    emit({ preset: p, range: computeRange(p) });
  };

  const onRangeChange = (dates: null | [Dayjs, Dayjs]) => {
    if (!dates) return;
    emit({
      preset: "custom",
      range: [dates[0].startOf("day"), dates[1].endOf("day")],
    });
  };

  const onMarketChange = (val: string) => emit({ market: val });

  return (
    <div
      className={clsx(
        "w-full flex flex-col gap-3",
        "md:flex-row md:items-center md:justify-between"
      )}
    >
      <div className={clsx("w-full", "md:w-auto")}>
        <Segmented
          size="large"
          options={PRESET_OPTIONS}
          value={preset}
          onChange={onPresetChange}
          className="w-full md:w-auto"
        />
      </div>

      <Divider className={clsx("my-0 md:hidden")} />
      <Divider type="vertical" className={clsx("hidden md:block !h-8 !m-0")} />

      <div className={clsx("w-full", "md:w-[320px]")}>
        <RangePicker
          value={range}
          onChange={onRangeChange}
          allowClear={false}
          inputReadOnly
          size="large"
          className="w-full"
          disabled={preset !== "custom"}
          disabledDate={(d) => d && d.isAfter(dayjs().endOf("day"))}
        />
      </div>

      <Divider className={clsx("my-0 md:hidden")} />
      <Divider type="vertical" className={clsx("hidden md:block !h-8 !m-0")} />

      <div className={clsx("w-full", "md:w-[220px]")}>
        <Select
          size="large"
          value={market}
          onChange={onMarketChange}
          options={marketOptions}
          loading={marketsLoading}
          disabled={marketsLoading || marketsError === true}
          className="w-full"
          placeholder="All markets"
          showSearch
          optionFilterProp="label"
        />
      </div>
    </div>
  );
}
