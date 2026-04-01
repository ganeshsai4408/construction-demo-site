"use client";

import { useState } from "react";

interface Win2KWindowProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  width?: string;
  showToolbar?: boolean;
  showStatus?: boolean;
  statusText?: string;
  defaultMinimized?: boolean;
}

export default function Win2KWindow({
  title,
  icon = "🏗️",
  children,
  width = "100%",
  showToolbar = false,
  showStatus = false,
  statusText = "Done",
  defaultMinimized = false,
}: Win2KWindowProps) {
  const [minimized, setMinimized] = useState(defaultMinimized);
  const [maximized, setMaximized] = useState(false);

  return (
    <div
      className="win-window"
      style={{
        width: maximized ? "100%" : width,
        marginBottom: minimized ? "0" : undefined,
      }}
    >
      {/* Title Bar */}
      <div className="win-titlebar">
        <div style={{ display: "flex", alignItems: "center", gap: "4px", overflow: "hidden" }}>
          <span style={{ fontSize: "12px" }}>{icon}</span>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "11px" }}>
            {title}
          </span>
        </div>
        <div className="win-titlebar-buttons">
          <button
            className="win-ctrl-btn"
            title="Minimize"
            onClick={() => setMinimized(!minimized)}
            style={{ fontSize: "8px" }}
          >
            _
          </button>
          <button
            className="win-ctrl-btn"
            title="Maximize"
            onClick={() => setMaximized(!maximized)}
            style={{ fontSize: "8px" }}
          >
            □
          </button>
          <button className="win-ctrl-btn" title="Close" style={{ fontSize: "9px", fontWeight: "bold" }}>
            ✕
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Menu Bar */}
          <div className="win-menubar">
            {["File", "Edit", "View", "Favorites", "Tools", "Help"].map((item) => (
              <div key={item} className="win-menu-item">
                <span style={{ textDecoration: "underline" }}>{item[0]}</span>{item.slice(1)}
              </div>
            ))}
          </div>

          {showToolbar && (
            <div className="win-toolbar">
              {[
                { icon: "◀", title: "Back" },
                { icon: "▶", title: "Forward" },
                { icon: "✕", title: "Stop" },
                { icon: "↻", title: "Refresh" },
                { icon: "🏠", title: "Home" },
              ].map((btn) => (
                <div key={btn.title} className="win-toolbar-btn" title={btn.title} style={{ fontSize: "12px" }}>
                  {btn.icon}
                </div>
              ))}
              <div className="win-separator" />
              <div className="win-toolbar-btn" title="Search" style={{ fontSize: "12px" }}>🔍</div>
              <div className="win-toolbar-btn" title="Favorites" style={{ fontSize: "12px" }}>⭐</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "4px", padding: "0 4px" }}>
                <span style={{ fontSize: "11px", fontFamily: "Tahoma, sans-serif" }}>Address</span>
                <input
                  readOnly
                  value="http://www.constructionexcellence.com/"
                  className="win-address-bar"
                  style={{ flex: 1 }}
                />
                <button className="win-btn" style={{ minWidth: "40px", padding: "2px 8px", fontSize: "11px" }}>Go</button>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="win-window-inner" style={{ margin: "2px", background: "#fff" }}>
            {children}
          </div>

          {showStatus && (
            <div className="win-statusbar">
              <div className="win-status-pane" style={{ flex: 1 }}>{statusText}</div>
              <div className="win-status-pane" style={{ width: "100px" }}>Internet zone</div>
              <div className="win-status-pane" style={{ width: "60px" }}>🔒</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
