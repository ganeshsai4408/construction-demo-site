"use client";

import { useState, useEffect } from "react";

export default function Win2KTaskbar() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
      setDate(now.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="win-taskbar">
      {/* Start Button */}
      <button className="win-start-btn">
        <span style={{ fontSize: "13px" }}>⊞</span>
        <span>start</span>
      </button>

      {/* Divider */}
      <div style={{ width: "2px", height: "24px", background: "rgba(255,255,255,0.2)", margin: "0 4px" }} />

      {/* Quick Launch icons */}
      <div style={{ display: "flex", gap: "2px", marginRight: "4px" }}>
        {["🌐", "📧", "📁"].map((icon, i) => (
          <div key={i} className="win-toolbar-btn" title={["Internet Explorer", "Outlook Express", "My Documents"][i]}
            style={{ width: "22px", height: "22px", border: "none", fontSize: "14px", cursor: "pointer", color: "#fff" }}>
            {icon}
          </div>
        ))}
      </div>

      <div style={{ width: "1px", height: "20px", background: "rgba(255,255,255,0.2)", marginRight: "6px" }} />

      {/* Task button - active window */}
      <button className="win-task-btn active" style={{ maxWidth: "200px" }}>
        <span>🏗️</span>
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          Real Estate Showcase
        </span>
      </button>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* System Tray */}
      <div className="win-tray" style={{ gap: "6px" }}>
        <span title="Sound">🔊</span>
        <span title="Network">🖧</span>
        <div style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.3)" }} />
        <div style={{ textAlign: "center", lineHeight: 1.2 }}>
          <div style={{ fontSize: "11px", fontWeight: "bold" }}>{time}</div>
          <div style={{ fontSize: "9px", opacity: 0.8 }}>{date}</div>
        </div>
      </div>
    </div>
  );
}
