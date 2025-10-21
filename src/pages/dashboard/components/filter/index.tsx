import { Segmented, DatePicker, Select, Space, Divider } from "antd";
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
    <Space
      wrap
      size="middle"
      align="center"
      style={{ width: "100%", justifyContent: "space-between" }}
    >
      <Segmented
        size="large"
        options={PRESET_OPTIONS}
        value={preset}
        onChange={onPresetChange}
      />

      <Divider type="vertical" />

      <RangePicker
        value={range}
        onChange={onRangeChange}
        allowClear={false}
        inputReadOnly
        size="large"
        style={{ minWidth: 300 }}
        disabled={preset !== "custom"}
        disabledDate={(d) => d && d.isAfter(dayjs().endOf("day"))}
      />

      <Divider type="vertical" />

      <Select
        size="large"
        value={market}
        onChange={onMarketChange}
        options={marketOptions}
        loading={marketsLoading}
        disabled={marketsLoading || marketsError === true}
        style={{ minWidth: 200 }}
        placeholder="All markets"
        showSearch
        optionFilterProp="label"
      />
    </Space>
  );
}
