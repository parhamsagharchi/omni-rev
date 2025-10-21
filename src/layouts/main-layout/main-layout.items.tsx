import { Paths } from "@/router/paths";
import { UserOutlined, VideoCameraOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";

export const mainLayoutItems: Required<MenuProps>["items"] = [
  { key: Paths.dashboard.href, icon: <UserOutlined />, label: "Dashboard" },
  {
    key: Paths.contacts.href,
    icon: <VideoCameraOutlined />,
    label: "Contacts",
  },
];
export default mainLayoutItems;
