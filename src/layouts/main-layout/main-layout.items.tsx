import { Paths } from "@/router/paths";
import { UserOutlined, DashboardOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";

export const mainLayoutItems: Required<MenuProps>["items"] = [
  {
    key: Paths.dashboard.href,
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: Paths.contacts.href,
    icon: <UserOutlined />,
    label: "Contacts",
  },
];

export default mainLayoutItems;
