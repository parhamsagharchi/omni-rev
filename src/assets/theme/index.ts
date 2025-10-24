import { theme, ThemeConfig } from "antd";

export const palette: ThemeConfig | undefined = {
  token: {
    colorPrimary: "#44E457",
    colorPrimaryHover: "#16A34A",
    colorPrimaryActive: "#16A34A",

    colorTextBase: "#111827",
    colorBgBase: "#F9FAFB",
    colorBgContainer: "#FFFFFF",
    colorBgElevated: "#FFFFFF",
    colorBorder: "#D1D5DB",
    colorBorderSecondary: "#D1D5DB",

    controlOutline: "rgba(68, 228, 87, 0.25)",
  },
  components: {
    Input: {
      activeBorderColor: "#44E457",
      hoverBorderColor: "#44E457",
    },
    Select: {
      activeBorderColor: "#44E457",
      hoverBorderColor: "#44E457",
    },
    DatePicker: {
      activeBorderColor: "#44E457",
      hoverBorderColor: "#44E457",
      cellHoverWithRangeBg: "rgba(68, 228, 87, 0.08)",
      cellActiveWithRangeBg: "rgba(68, 228, 87, 0.12)",
      cellRangeBorderColor: "rgba(68, 228, 87, 0.35)",
    },
    Table: {
      headerColor: "#111827",
    },
  },
  algorithm: theme.defaultAlgorithm,
};
