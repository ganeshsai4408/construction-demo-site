"use client";

import { useEffect, useState } from "react";
import Win2KWindow from "@/components/Win2KWindow";
import Win2KTaskbar from "@/components/Win2KTaskbar";
import Win2KLoadingDialog from "@/components/Win2KLoadingDialog";

const FRAME_COUNT = 80;
const SCROLL_HEIGHT = 4000;

const projects = [
  { name: "Skyline Tower Residences", type: "Luxury High-Rise", floors: 42, status: "Completed", year: "2003", icon: "🏢" },
  { name: "Heritage Business Park", type: "Commercial Complex", floors: 8, status: "In Progress", year: "2004", icon: "🏗️" },
  { name: "Garden Estate Villas", type: "Residential Estate", floors: 3, status: "Planning", year: "2004", icon: "🏡" },
  { name: "Metro Transit Hub", type: "Infrastructure", floors: 5, status: "Completed", year: "2002", icon: "🏛️" },
];

const stats = [
  { label: "Projects Completed", value: "150+", icon: "✅" },
  { label: "Years in Business", value: "25", icon: "📅" },
  { label: "Sq. Ft. Built", value: "12M+", icon: "📐" },
  { label: "Client Satisfaction", value: "99%", icon: "⭐" },
];

const services = [
  { title: "Residential Construction", desc: "Luxury villas, apartments, and housing complexes built to the highest standards.", icon: "🏠" },
  { title: "Commercial Development", desc: "Office towers, retail centers, and mixed-use developments.", icon: "🏢" },
  { title: "Infrastructure Projects", desc: "Roads, bridges, transit systems, and public works.", icon: "🌉" },
  { title: "Real Estate Consulting", desc: "Market analysis, project feasibility, and investment advisory.", icon: "📊" },
];

export default function Home() {
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // Load frames
  useEffect(() => {
    let loaded = 0;
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      const padded = i.toString().padStart(3, "0");
      img.src = `/frames/Apartment_building_rooftop_new1_${padded}.jpg`;
      const onDone = () => {
        loaded++;
        loadedImages[i] = img;
        setLoadedFrames(loaded);
        if (loaded === FRAME_COUNT) {
          setImages([...loadedImages]);
          setTimeout(() => setIsLoaded(true), 400);
        }
      };
      img.onload = onDone;
      img.onerror = onDone;
    }
  }, []);

  // Scroll tracking
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Frame update
  useEffect(() => {
    if (!isLoaded || images.length === 0) return;
    const fraction = Math.max(0, Math.min(1, scrollY / SCROLL_HEIGHT));
    setCurrentFrame(Math.min(FRAME_COUNT - 1, Math.floor(fraction * FRAME_COUNT)));
  }, [scrollY, isLoaded, images.length]);

  const progress = Math.round((loadedFrames / FRAME_COUNT) * 100);
  const currentImg = images[currentFrame];

  return (
    <main
      style={{
        background: "#008080",
        minHeight: "100vh",
        fontFamily: "Tahoma, Verdana, Arial, sans-serif",
        fontSize: "11px",
        paddingBottom: "40px",
      }}
    >
      {/* Loading Dialog (Win2K style) */}
      {!isLoaded && <Win2KLoadingDialog progress={progress} />}

      {/* Desktop background with building canvas - mimics "My Computer -> Wallpaper" */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#008080",
          zIndex: -1,
          overflow: "hidden",
        }}
      >
        {currentImg && currentImg.width > 0 && isLoaded && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={currentImg.src}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.35,
            }}
          />
        )}
        {/* Teal tile pattern over image */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)",
        }} />
      </div>

      {/* Scroll spacer for canvas animation */}
      <div style={{ height: `${SCROLL_HEIGHT}px`, pointerEvents: "none", width: "1px" }} />

      {/* Main Content — pinned after scroll */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "900px",
          margin: "0 auto",
          padding: "16px 12px 60px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* === IE-Style browser window with Marquee === */}
        <Win2KWindow
          title="Construction Excellence — Microsoft Internet Explorer"
          icon="🌐"
          showToolbar
          showStatus
          statusText="Done"
        >
          <div>
            {/* Marquee banner */}
            <marquee scrollamount={4}>
              🏗️ &nbsp; WELCOME TO CONSTRUCTION EXCELLENCE &nbsp;|&nbsp; Premium Real Estate &amp; Construction Services &nbsp;|&nbsp;
              Built on Trust, Delivered with Precision &nbsp;|&nbsp; 150+ Projects Completed &nbsp;|&nbsp;
              Call Us: 1-800-BUILDIT &nbsp;|&nbsp; Email: info@constructionexcellence.com &nbsp; 🏗️
            </marquee>

            {/* Hero banner */}
            <div
              style={{
                background: "linear-gradient(to right, #000080, #1084d0)",
                color: "#ffffff",
                padding: "20px 16px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "28px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "8px" }}>
                🏗️ Construction Excellence™
              </div>
              <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "4px" }}>
                Build. Design. Deliver.
              </div>
              <div
                style={{
                  display: "inline-block",
                  background: "#ffff00",
                  color: "#000080",
                  fontWeight: "bold",
                  padding: "2px 10px",
                  fontSize: "11px",
                  marginTop: "6px",
                }}
              >
                ★ AWARD-WINNING CONSTRUCTION FIRM EST. 1978 ★
              </div>
            </div>

            {/* Nav bar */}
            <div style={{
              display: "flex",
              background: "#c0c0c0",
              borderBottom: "2px solid #808080",
              padding: "0",
            }}>
              {["Home", "Our Projects", "Services", "About Us", "Contact Us", "Site Map"].map((item, i) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    padding: "5px 10px",
                    fontSize: "11px",
                    fontWeight: "bold",
                    color: i === 0 ? "#fff" : "#000080",
                    background: i === 0 ? "#000080" : "transparent",
                    textDecoration: "none",
                    borderRight: "1px solid #808080",
                    whiteSpace: "nowrap",
                  }}
                  onMouseOver={e => {
                    if (i !== 0) {
                      (e.currentTarget as HTMLAnchorElement).style.background = "#000080";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                    }
                  }}
                  onMouseOut={e => {
                    if (i !== 0) {
                      (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#000080";
                    }
                  }}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Main layout: sidebar + content */}
            <div style={{ display: "flex", background: "#ffffff" }}>
              {/* Left Sidebar */}
              <div
                style={{
                  width: "180px",
                  flexShrink: 0,
                  borderRight: "1px solid #808080",
                  background: "#f0f0f0",
                  padding: "8px",
                }}
              >
                {/* Quick Links box */}
                <div
                  style={{
                    border: "1px solid #808080",
                    background: "#d4d0c8",
                    marginBottom: "8px",
                  }}
                >
                  <div style={{ background: "#000080", color: "#fff", padding: "2px 6px", fontWeight: "bold", fontSize: "11px" }}>
                    📌 Quick Links
                  </div>
                  <div style={{ padding: "4px" }}>
                    {["Latest Projects", "Request Quote", "Photo Gallery", "News & Events", "Download Catalog", "Careers"].map((link) => (
                      <div key={link} style={{ borderBottom: "1px solid #c0c0c0", padding: "3px 0" }}>
                        <a href="#" style={{ fontSize: "11px", color: "#000080" }}>» {link}</a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats box */}
                <div style={{ border: "1px solid #808080", background: "#d4d0c8", marginBottom: "8px" }}>
                  <div style={{ background: "#800000", color: "#fff", padding: "2px 6px", fontWeight: "bold", fontSize: "11px" }}>
                    📊 Company Stats
                  </div>
                  <div style={{ padding: "4px" }}>
                    {stats.map((stat) => (
                      <div key={stat.label} style={{ padding: "3px 0", borderBottom: "1px solid #c0c0c0" }}>
                        <div style={{ fontSize: "10px", color: "#444" }}>{stat.icon} {stat.label}</div>
                        <div style={{ fontWeight: "bold", color: "#000080", fontSize: "13px" }}>{stat.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Animated GIF-style badge */}
                <div style={{ textAlign: "center", padding: "4px", border: "2px solid #ffff00", background: "#ff0000" }}>
                  <div style={{ color: "#ffff00", fontWeight: "bold", fontSize: "10px", textTransform: "uppercase" }}>
                    🔥 HOT DEALS!
                  </div>
                  <div style={{ color: "#fff", fontSize: "10px" }}>
                    New Projects Available!
                  </div>
                  <a href="#" style={{ color: "#ffff00", fontSize: "10px" }}>Click Here!</a>
                </div>

                {/* Visitor counter */}
                <div style={{ marginTop: "8px", textAlign: "center", border: "1px solid #808080", padding: "4px", background: "#000", color: "#0f0" }}>
                  <div style={{ fontSize: "10px", fontFamily: "Courier New, monospace" }}>Visitors:</div>
                  <div style={{ fontFamily: "Courier New, monospace", fontSize: "16px", letterSpacing: "2px" }}>004,827</div>
                </div>
              </div>

              {/* Main Content Area */}
              <div style={{ flex: 1, padding: "12px" }}>
                {/* Welcome banner */}
                <div style={{ borderBottom: "2px solid #000080", marginBottom: "10px", paddingBottom: "6px" }}>
                  <h1 style={{ fontSize: "18px", color: "#000080", margin: "0 0 4px 0", fontFamily: "Tahoma, sans-serif" }}>
                    Welcome to Construction Excellence
                  </h1>
                  <p style={{ margin: 0, color: "#444", fontSize: "11px", lineHeight: "1.5" }}>
                    <strong>Built on Trust. Delivered with Precision.</strong> Since 1978, we have been
                    delivering world-class construction and real estate solutions without compromise.
                    Our commitment to quality and excellence has made us the industry leader.
                  </p>
                </div>

                {/* Services table */}
                <div style={{ marginBottom: "12px" }}>
                  <div style={{ background: "#000080", color: "#fff", padding: "3px 8px", fontWeight: "bold", marginBottom: "4px" }}>
                    🔧 Our Services
                  </div>
                  <table className="win-table" style={{ border: "1px solid #808080" }}>
                    <thead>
                      <tr>
                        <th style={{ width: "30px" }}>#</th>
                        <th>Service</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((svc, i) => (
                        <tr key={svc.title}>
                          <td style={{ textAlign: "center" }}>{svc.icon}</td>
                          <td style={{ fontWeight: "bold", color: "#000080", whiteSpace: "nowrap" }}>
                            <a href="#" style={{ textDecoration: "none", color: "#000080", fontWeight: "bold" }}>
                              {svc.title}
                            </a>
                          </td>
                          <td style={{ color: "#444", fontSize: "10px" }}>{svc.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Featured project */}
                <div style={{ borderTop: "2px solid #000080", paddingTop: "10px" }}>
                  <div style={{ background: "#000080", color: "#fff", padding: "3px 8px", fontWeight: "bold", marginBottom: "4px" }}>
                    🏆 Featured Project: Skyline Tower
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <div
                      style={{
                        width: "120px",
                        height: "90px",
                        background: "linear-gradient(135deg, #c0c0c0 0%, #808080 100%)",
                        border: "2px inset #808080",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "36px",
                        flexShrink: 0,
                      }}
                    >
                      🏢
                    </div>
                    <div>
                      <p style={{ margin: "0 0 4px 0", fontSize: "11px", lineHeight: "1.5" }}>
                        The <strong>Skyline Tower Residences</strong> is our flagship project —
                        a 42-story luxury high-rise featuring 280 premium apartments, rooftop amenities,
                        and smart-home technology throughout. Completed on time and under budget.
                      </p>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        <button className="win-btn">View Details</button>
                        <button className="win-btn">Photo Tour</button>
                        <button className="win-btn">Contact Us</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Win2KWindow>

        {/* === Projects Window === */}
        <Win2KWindow title="Our Projects - File Manager" icon="📁">
          <div style={{ padding: "8px", background: "#d4d0c8" }}>
            <div style={{ background: "#000080", color: "#fff", padding: "3px 8px", fontWeight: "bold", marginBottom: "8px" }}>
              📁 Active Projects — {new Date().getFullYear()}
            </div>

            {/* Toolbar-style buttons */}
            <div style={{ display: "flex", gap: "4px", marginBottom: "6px" }}>
              {["All Projects", "Completed", "In Progress", "Planning"].map((f, i) => (
                <button key={f} className="win-btn" style={{ fontSize: "11px", minWidth: "auto", padding: "2px 10px",
                  ...(i === 0 ? {
                    borderTop: "2px solid #808080",
                    borderLeft: "2px solid #808080",
                    borderRight: "2px solid #fff",
                    borderBottom: "2px solid #fff",
                  } : {})
                }}>
                  {f}
                </button>
              ))}
            </div>

            {/* Projects table */}
            <table className="win-table" style={{ border: "1px solid #808080", background: "#fff" }}>
              <thead>
                <tr>
                  <th style={{ width: "24px" }}></th>
                  <th>Project Name</th>
                  <th>Type</th>
                  <th>Floors</th>
                  <th>Status</th>
                  <th>Est. Completion</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.name} style={{ cursor: "pointer" }}>
                    <td style={{ textAlign: "center" }}>{p.icon}</td>
                    <td>
                      <a href="#" style={{ color: "#000080", fontWeight: "bold", fontSize: "11px" }}>
                        {p.name}
                      </a>
                    </td>
                    <td style={{ color: "#444" }}>{p.type}</td>
                    <td style={{ textAlign: "center" }}>{p.floors}</td>
                    <td>
                      <span style={{
                        padding: "1px 6px",
                        fontSize: "10px",
                        fontWeight: "bold",
                        background: p.status === "Completed" ? "#008000" : p.status === "In Progress" ? "#000080" : "#800080",
                        color: "#fff",
                      }}>
                        {p.status}
                      </span>
                    </td>
                    <td>{p.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: "6px", fontSize: "10px", color: "#444" }}>
              4 object(s) | 2 completed | Ready
            </div>
          </div>
        </Win2KWindow>

        {/* === Contact / Dialog Window === */}
        <Win2KWindow title="Contact Us — Real Estate Inquiry Form" icon="📧">
          <div style={{ padding: "12px", background: "#d4d0c8" }}>
            <div style={{ display: "flex", gap: "12px" }}>
              {/* Form */}
              <div style={{ flex: 1 }}>
                <div style={{ background: "#000080", color: "#fff", padding: "3px 8px", fontWeight: "bold", marginBottom: "8px" }}>
                  📬 Send Us a Message
                </div>

                {/* Groupbox */}
                <div className="win-groupbox">
                  <div className="win-groupbox-label">Contact Information</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
                    {[
                      { label: "Full Name:", placeholder: "John Smith" },
                      { label: "Email:", placeholder: "john@company.com" },
                      { label: "Phone:", placeholder: "+1 (555) 000-0000" },
                      { label: "Subject:", placeholder: "Project Inquiry" },
                    ].map((field) => (
                      <div key={field.label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <label style={{ width: "70px", flexShrink: 0, fontSize: "11px", textAlign: "right" }}>
                          {field.label}
                        </label>
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          className="win-sunken"
                          style={{
                            flex: 1,
                            height: "20px",
                            fontFamily: "Tahoma, sans-serif",
                            fontSize: "11px",
                            padding: "0 4px",
                            outline: "none",
                          }}
                        />
                      </div>
                    ))}

                    <div style={{ display: "flex", alignItems: "flex-start", gap: "6px" }}>
                      <label style={{ width: "70px", flexShrink: 0, fontSize: "11px", textAlign: "right", paddingTop: "2px" }}>
                        Message:
                      </label>
                      <textarea
                        placeholder="Please describe your project..."
                        className="win-sunken"
                        rows={3}
                        style={{
                          flex: 1,
                          fontFamily: "Tahoma, sans-serif",
                          fontSize: "11px",
                          padding: "2px 4px",
                          resize: "vertical",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "6px", marginTop: "8px" }}>
                  <button className="win-btn">Submit</button>
                  <button className="win-btn">Reset</button>
                  <button className="win-btn">Cancel</button>
                </div>
              </div>

              {/* Right info panel */}
              <div style={{ width: "160px", flexShrink: 0 }}>
                <div style={{ background: "#000080", color: "#fff", padding: "3px 8px", fontWeight: "bold", marginBottom: "8px" }}>
                  📞 Reach Us
                </div>
                <div style={{ fontSize: "11px", lineHeight: "1.8" }}>
                  <div><strong>Phone:</strong><br />1-800-BUILDIT</div>
                  <div style={{ borderTop: "1px solid #808080", marginTop: "4px", paddingTop: "4px" }}>
                    <strong>Email:</strong><br />
                    <a href="mailto:info@construction.com" style={{ fontSize: "10px" }}>
                      info@constructionexcellence.com
                    </a>
                  </div>
                  <div style={{ borderTop: "1px solid #808080", marginTop: "4px", paddingTop: "4px" }}>
                    <strong>Hours:</strong><br />
                    Mon–Fri: 8am–6pm<br />
                    Sat: 9am–2pm
                  </div>
                  <div style={{ borderTop: "1px solid #808080", marginTop: "4px", paddingTop: "4px" }}>
                    <strong>Address:</strong><br />
                    123 Build Ave,<br />
                    Suite 400<br />
                    New York, NY 10001
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Win2KWindow>

        {/* Footer / Copyright bar */}
        <div
          style={{
            background: "#d4d0c8",
            borderTop: "2px solid #fff",
            borderLeft: "2px solid #fff",
            borderRight: "2px solid #404040",
            borderBottom: "2px solid #404040",
            padding: "6px 12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "10px",
          }}
        >
          <span>
            © 2003 Construction Excellence, Inc. All Rights Reserved. |{" "}
            <a href="#">Privacy Policy</a> |{" "}
            <a href="#">Terms of Use</a> |{" "}
            <a href="#">Sitemap</a>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ background: "#fff", padding: "1px 4px", border: "1px solid #808080", fontSize: "10px" }}>
              Best viewed in 800×600
            </span>
            <span>🌐 IE 6.0+</span>
            <span>⚡ Netscape 4+</span>
          </div>
        </div>
      </div>

      {/* Windows Taskbar */}
      <Win2KTaskbar />
    </main>
  );
}
