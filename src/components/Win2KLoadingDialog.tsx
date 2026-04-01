"use client";

export default function Win2KLoadingDialog({ progress }: { progress: number }) {
  if (progress >= 100) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#008080",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9998,
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {/* Dialog Window */}
      <div className="win-window" style={{ width: "320px" }}>
        <div className="win-titlebar">
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ fontSize: "12px" }}>⏳</span>
            <span>Loading...</span>
          </div>
          <div className="win-titlebar-buttons">
            <button className="win-ctrl-btn" style={{ fontSize: "8px" }}>✕</button>
          </div>
        </div>

        <div className="win-window-inner" style={{ margin: "2px" }}>
          <div style={{ padding: "16px", background: "#d4d0c8", display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* Icon + message */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ fontSize: "32px" }}>🏗️</div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "4px" }}>Construction Excellence</div>
                <div style={{ fontSize: "11px", color: "#444" }}>
                  Loading simulation frames, please wait...
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="win-progress-track">
              <div
                className="win-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "11px", color: "#444" }}>
                {progress}% complete
              </span>
              <button className="win-btn">Cancel</button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop icons */}
      <div style={{ position: "absolute", top: "16px", left: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {[
          { icon: "💻", label: "My Computer" },
          { icon: "🗑️", label: "Recycle Bin" },
          { icon: "🌐", label: "Internet Explorer" },
          { icon: "📁", label: "My Documents" },
        ].map((item) => (
          <div
            key={item.label}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "60px", gap: "4px", cursor: "pointer" }}
          >
            <div style={{ fontSize: "28px" }}>{item.icon}</div>
            <div className="win-icon-label" style={{ fontSize: "10px", color: "#fff", textShadow: "1px 1px 2px #000", textAlign: "center" }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
