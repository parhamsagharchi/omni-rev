import { useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Menu, Tooltip } from "antd";
import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import clsx from "clsx";
import Logo from "@/assets/images/logo.png";
import mainLayoutItems from "./main-layout.items";
import { COLLAPSED_W, EXPANDED_W } from "./main-layout.constant";

import "./main-layout.scss";

export default function MainLayout() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const items = useMemo(
    () =>
      (mainLayoutItems || []).map((it: any) => ({
        ...it,
        label: collapsed ? null : it?.label,
        title: it?.label,
      })),
    [collapsed]
  );

  return (
    <div className="app">
      <aside
        className={clsx(
          "sidebar",
          collapsed ? "sidebar--collapsed" : "sidebar--expanded"
        )}
      >
        <div
          className={clsx(
            "sidebar__brand",
            collapsed && "sidebar__brand--center"
          )}
        >
          <img
            src={Logo}
            alt="Omnirev Logo"
            className={clsx(
              "sidebar__brand-img",
              collapsed
                ? "sidebar__brand-img--collapsed"
                : "sidebar__brand-img--expanded"
            )}
          />
        </div>

        <div className="sidebar__scroll">
          <Menu
            mode="inline"
            items={items as any}
            onClick={({ key }) => navigate(String(key))}
            inlineCollapsed={collapsed}
            inlineIndent={12}
            style={{ width: collapsed ? COLLAPSED_W : EXPANDED_W }}
            className="sidebar__menu"
          />
        </div>

        <div className="sidebar__actions">
          {/* Logout button */}
          <Tooltip title={collapsed ? "Logout" : ""} placement="right">
            <button
              type="button"
              className={clsx(
                "sidebar__btn",
                collapsed && "sidebar__btn--center"
              )}
              title="Logout"
              onClick={() => {
                /* TODO */
              }}
            >
              <LogoutOutlined />
              {!collapsed && <span>Logout</span>}
            </button>
          </Tooltip>

          {/* Collapse/Expand button */}
          <Tooltip title={collapsed ? "Collapse" : ""} placement="right">
            <button
              type="button"
              className={clsx(
                "sidebar__btn sidebar__btn--top-border",
                collapsed && "sidebar__btn--center"
              )}
              onClick={() => setCollapsed((v) => !v)}
              title={collapsed ? "Expand" : "Collapse"}
            >
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              {!collapsed && <span>{collapsed ? "Expand" : "Collapse"}</span>}
            </button>
          </Tooltip>
        </div>
      </aside>

      <main
        className={clsx(
          "app__main",
          collapsed ? "app__main--collapsed" : "app__main--expanded"
        )}
      >
        <div
          className={clsx(
            "app__container",
            collapsed ? "app__container--collapsed" : "app__container--expanded"
          )}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
}
