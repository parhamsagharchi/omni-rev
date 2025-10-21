import { useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Layout, Menu, Tooltip } from "antd";
import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import clsx from "clsx";
import Logo from "@/assets/images/logo.png";
import mainLayoutItems from "./main-layout.items";
import { COLLAPSED_W, EXPANDED_W } from "./main-layout.constant";
import { AuthGuardProvider } from "@/providers/auth-guard";
import useAuth from "@/hooks/use-auth";

import "./main-layout.scss";

const { Sider, Content } = Layout;

export default function MainLayout() {
  const navigate = useNavigate();
  const { logoutUser } = useAuth();
  const [broken, setBroken] = useState<boolean>(false);
  const [userCollapsed, setUserCollapsed] = useState<boolean>(false);

  const collapsed = broken || userCollapsed;

  const items = useMemo(
    () =>
      (mainLayoutItems || []).map((it: any) => ({
        ...it,
        label: collapsed ? null : it?.label,
        title: it?.label,
      })),
    [collapsed]
  );

  const handleToggle = () => setUserCollapsed((v) => !v);

  return (
    <AuthGuardProvider>
      <Layout className="app">
        <Sider
          breakpoint="lg"
          collapsedWidth={COLLAPSED_W}
          width={EXPANDED_W}
          collapsed={collapsed}
          trigger={null}
          onBreakpoint={(isBroken) => {
            setBroken(isBroken);
          }}
          className={clsx(
            "sidebar",
            collapsed ? "sidebar--collapsed" : "sidebar--expanded"
          )}
        >
          {/* Brand */}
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

          {/* Menu (scrolls) */}
          <div className="sidebar__scroll">
            <Menu
              mode="inline"
              items={items as any}
              inlineCollapsed={collapsed}
              inlineIndent={12}
              onClick={({ key }) => navigate(String(key))}
              className="sidebar__menu"
            />
          </div>

          {/* Actions */}
          <div className="sidebar__actions">
            <Tooltip title="Logout" placement="right">
              <button
                type="button"
                className={clsx(
                  "sidebar__btn",
                  collapsed && "sidebar__btn--center"
                )}
                onClick={() => {
                  logoutUser();
                }}
              >
                <LogoutOutlined />
                {!collapsed && <span>Logout</span>}
              </button>
            </Tooltip>

            <Tooltip
              title={collapsed ? "Expand" : "Collapse"}
              placement="right"
            >
              <button
                type="button"
                className={clsx(
                  "sidebar__btn sidebar__btn--top-border",
                  collapsed && "sidebar__btn--center"
                )}
                onClick={handleToggle}
              >
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                {!collapsed && <span>{collapsed ? "Expand" : "Collapse"}</span>}
              </button>
            </Tooltip>
          </div>
        </Sider>

        <Layout>
          <Content
            className={clsx(
              "app__main",
              collapsed ? "app__main--collapsed" : "app__main--expanded"
            )}
          >
            <div
              className={clsx(
                "app__container",
                collapsed
                  ? "app__container--collapsed"
                  : "app__container--expanded"
              )}
            >
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </AuthGuardProvider>
  );
}
