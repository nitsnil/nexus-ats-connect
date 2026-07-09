import { useState, useEffect, useRef } from "react";

const MOCK_CLIENTS = [
  { id: 1, name: "Infosys Limited", spoc: "Priya Sharma", plan: "Enterprise", companyType: "Enterprise JP", companyId: "CMP-10291", ats: "workday", status: "Active", onboarded: "2024-01-15" },
  { id: 2, name: "Wipro Technologies", spoc: "Rahul Mehta", plan: "Pro", companyType: "Regular", companyId: "CMP-10384", ats: "zohorecruit", status: "Pending", onboarded: null },
  { id: 3, name: "TCS Digital", spoc: "Anjali Singh", plan: "Enterprise", companyType: "Enterprise JP", companyId: "CMP-10512", ats: "darwinbox", status: "Active", onboarded: "2024-03-22" },
];

const SEGMENTS = {
  IT: ["Engineering", "Data Science", "DevOps", "QA", "Product"],
  Sales: ["Field Sales", "Inside Sales", "Key Accounts", "Pre-Sales"],
  BPO: ["Voice", "Non-Voice", "Back Office", "Blended"],
  Finance: ["Accounting", "Risk & Compliance", "Investment Banking", "Tax"],
  Operations: ["Supply Chain", "Logistics", "Procurement", "Facilities"],
};

const DEFAULT_RULES = [
  { id: 1, category: "IT", segment: "Engineering", extraFields: [], applyRule: "SHORTLISTED_ONLY", active: true },
  { id: 2, category: "Sales", segment: "Field Sales", extraFields: ["willingToTravel", "twoWheelerLicense", "languagesKnown"], applyRule: "ALL", active: true },
  { id: 3, category: "BPO", segment: "Voice", extraFields: ["shiftPreference", "englishProficiency"], applyRule: "ALL", active: false },
];

function generateToken(prefix = "ntk_live") {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const rand = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${prefix}_${rand(8)}_${rand(16)}`;
}

const PENDING_APPROVERS = [
  { name: "Akansha Bhutani", role: "Program Manager - Implementation", avatar: "A" },
];

function Badge({ status }) {
  const [showApprovers, setShowApprovers] = useState(false);
  const [tipPos, setTipPos] = useState({ top: 0, left: 0 });
  const badgeRef = useRef(null);
  const map = {
    Active: { bg: "#e6f9f0", color: "#0f7a45", dot: "#0f7a45" },
    Pending: { bg: "#fff8e6", color: "#a06000", dot: "#d48800" },
    Inactive: { bg: "#f5f5f5", color: "#666", dot: "#999" },
    SHORTLISTED_ONLY: { bg: "#eef3ff", color: "#3b5bdb", dot: "#3b5bdb" },
    ALL: { bg: "#e6f9f0", color: "#0f7a45", dot: "#0f7a45" },
  };
  const s = map[status] || map.Inactive;
  const isPending = status === "Pending";
  const label = status === "SHORTLISTED_ONLY" ? "Shortlisted only" : status === "ALL" ? "All applies" : status;

  const handleEnter = () => {
    if (badgeRef.current) {
      const r = badgeRef.current.getBoundingClientRect();
      setTipPos({ top: r.bottom + 8, left: r.left + r.width / 2 });
    }
    setShowApprovers(true);
  };

  if (!isPending) {
    return (
      <span style={{ background: s.bg, color: s.color, borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
        {label}
      </span>
    );
  }

  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <span ref={badgeRef} onMouseEnter={handleEnter} onMouseLeave={() => setShowApprovers(false)}
        style={{ background: s.bg, color: s.color, borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 5, whiteSpace: "nowrap", cursor: "default", borderBottom: "1.5px dashed #d48800" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
        {label}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.6 }}><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg>
      </span>
      {showApprovers && (
        <div style={{ position: "fixed", top: tipPos.top, left: tipPos.left, transform: "translateX(-50%)", background: "#fff", border: "1px solid #e9ecef", borderRadius: 10, padding: "12px 16px", zIndex: 9999, boxShadow: "0 8px 32px rgba(0,0,0,0.15)", minWidth: 230, whiteSpace: "nowrap", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -5, left: "50%", transform: "translateX(-50%) rotate(45deg)", width: 10, height: 10, background: "#fff", border: "1px solid #e9ecef", borderBottom: "none", borderRight: "none" }} />
          <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>Pending approval from</div>
          {PENDING_APPROVERS.map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: i > 0 ? 8 : 0, marginTop: i > 0 ? 8 : 0, borderTop: i > 0 ? "1px solid #f1f3f5" : "none" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#fff8e6", border: "2px solid #d48800", color: "#a06000", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{a.avatar}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>{a.name}</div>
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 1 }}>{a.role}</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: "1px solid #f1f3f5", fontSize: 11, color: "#9ca3af", display: "flex", alignItems: "center", gap: 5 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg>
            Approval pending · Integration on hold
          </div>
        </div>
      )}
    </span>
  );
}

function TokenDisplay({ token, revealed, onReveal, onCopy, copied }) {
  const masked = token ? token.slice(0, 12) + "••••••••••••" + token.slice(-4) : "";
  return (
    <div style={{ background: "#f8f9fa", border: "1px solid #e9ecef", borderRadius: 8, padding: "10px 14px", fontFamily: "monospace", fontSize: 13, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <span style={{ flex: 1, wordBreak: "break-all", color: "#212529" }}>{revealed ? token : masked}</span>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={onReveal} style={{ ...btnSm, background: "#fff", border: "1px solid #dee2e6", color: "#495057" }}>
          {revealed ? "🙈 Hide" : "👁 Reveal"}
        </button>
        <button onClick={onCopy} style={{ ...btnSm, background: copied ? "#0f7a45" : "#fff", border: "1px solid #dee2e6", color: copied ? "#fff" : "#495057" }}>
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

const btnSm = { padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", fontWeight: 500, transition: "all 0.15s" };
const btnPrimary = { padding: "8px 18px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 600, background: "#4f46e5", color: "#fff", border: "none", transition: "all 0.15s" };
const btnSecondary = { padding: "8px 18px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 600, background: "#fff", color: "#374151", border: "1px solid #d1d5db", transition: "all 0.15s" };

function InfoDrawer({ onClose }) {
  const [tab, setTab] = useState("post");
  const actions = {
    post: {
      label: "Post a job",
      method: "POST",
      desc: "Create a new job on Naukri from your ATS. Use your own clientJobRef in all future actions — Naukri handles the internal job ID mapping.",
      body: `{\n  "action": "post",\n  "jobMetadata": {\n    "category": "IT",\n    "segment": "Engineering",\n    "clientJobRef": "ATS-1029"\n  },\n  "jobDetails": {\n    "title": "Backend Engineer",\n    "description": "We are looking for...",\n    "location": ["Bangalore", "Remote"],\n    "experience": { "min": 2, "max": 5 },\n    "skills": ["Java", "Spring Boot"],\n    "vacancies": 3,\n    "salaryRange": {\n      "min": 800000,\n      "max": 1500000,\n      "currency": "INR"\n    }\n  }\n}`,
      response: `{\n  "status": "success",\n  "clientJobRef": "ATS-1029",\n  "message": "Job posted successfully"\n}`,
    },
    edit: {
      label: "Edit a job",
      method: "POST",
      desc: "Update an existing job. Pass your clientJobRef — the same reference ID used when posting. Only send the fields you want to change.",
      body: `{\n  "action": "edit",\n  "jobMetadata": {\n    "clientJobRef": "ATS-1029"\n  },\n  "jobDetails": {\n    "vacancies": 5,\n    "salaryRange": {\n      "min": 900000,\n      "max": 1600000,\n      "currency": "INR"\n    }\n  }\n}`,
      response: `{\n  "status": "success",\n  "clientJobRef": "ATS-1029",\n  "message": "Job updated successfully"\n}`,
    },
    repost: {
      label: "Repost a job",
      method: "POST",
      desc: "Refresh a job listing's ranking on Naukri (re-index without changing content). Pass your clientJobRef.",
      body: `{\n  "action": "repost",\n  "jobMetadata": {\n    "clientJobRef": "ATS-1029"\n  }\n}`,
      response: `{\n  "status": "success",\n  "clientJobRef": "ATS-1029",\n  "message": "Job reposted successfully"\n}`,
    },
    refresh: {
      label: "Refresh token",
      method: "POST",
      desc: "Called when a 401 is received. Pass the refresh token as Bearer. Returns a new active + refresh token pair. Refresh tokens are rotated on each use.",
      body: `{\n  "action": "refresh"\n}\n// Note: Pass your refresh_token in the\n// Authorization header, not the active token`,
      response: `{\n  "status": "success",\n  "activeToken": "ntk_live_...",\n  "refreshToken": "ntk_ref_...",\n  "activeTokenExpiry": "2024-07-10T10:00:00Z",\n  "refreshTokenExpiry": "2024-08-10T10:00:00Z"\n}`,
    },
  };
  const a = actions[tab];
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex" }}>
      <div style={{ flex: 1, background: "rgba(0,0,0,0.35)" }} onClick={onClose} />
      <div style={{ width: 560, background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid #e9ecef", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: "#111" }}>Job API — Integration guide</div>
            <div style={{ color: "#6c757d", fontSize: 13, marginTop: 2 }}>Endpoint: <code style={{ background: "#f1f3f5", padding: "1px 6px", borderRadius: 4 }}>POST https://hiring.naukri.com/ats-integration/job</code></div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#6c757d", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ padding: "16px 24px 8px" }}>
          <div style={{ background: "#fff8e6", border: "1px solid #ffe5a0", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#7a5800" }}>
            <strong>Authentication:</strong> All requests require <code>Authorization: Bearer &lt;active_token&gt;</code> in headers — except the <code>refresh</code> action, which uses the refresh token.
          </div>
        </div>

        <div style={{ padding: "8px 24px" }}>
          <div style={{ display: "flex", gap: 6, borderBottom: "1px solid #e9ecef", paddingBottom: 0 }}>
            {Object.entries(actions).map(([k, v]) => (
              <button key={k} onClick={() => setTab(k)} style={{ padding: "8px 14px", borderRadius: "6px 6px 0 0", fontSize: 13, fontWeight: tab === k ? 700 : 400, background: tab === k ? "#4f46e5" : "none", color: tab === k ? "#fff" : "#6c757d", border: "none", cursor: "pointer", marginBottom: -1 }}>
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 24px", flex: 1 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: "#4f46e5", color: "#fff", borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 700, marginRight: 8 }}>{a.method}</span>
            <span style={{ color: "#6c757d", fontSize: 13 }}>{a.desc}</span>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 6 }}>Request body</div>
            <pre style={{ background: "#1e1e2e", color: "#cdd6f4", borderRadius: 8, padding: 14, fontSize: 12, overflowX: "auto", margin: 0, lineHeight: 1.7 }}>{a.body}</pre>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 6 }}>Success response</div>
            <pre style={{ background: "#1e2d1e", color: "#a6e3a1", borderRadius: 8, padding: 14, fontSize: 12, overflowX: "auto", margin: 0, lineHeight: 1.7 }}>{a.response}</pre>
          </div>

          <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 8 }}>Error codes</div>
            {[
              ["401", "TOKEN_EXPIRED", "Active token expired — call refresh action"],
              ["401", "TOKEN_INVALID", "Token not recognised or revoked"],
              ["403", "SCOPE_MISMATCH", "Token doesn't have permission for this action"],
              ["422", "VALIDATION_FAILED", "Missing required fields for this category/segment"],
            ].map(([code, key, msg]) => (
              <div key={key} style={{ display: "flex", gap: 10, fontSize: 12, marginBottom: 6, alignItems: "flex-start" }}>
                <span style={{ background: "#fdecea", color: "#c62828", borderRadius: 4, padding: "1px 7px", fontWeight: 700, minWidth: 28, textAlign: "center" }}>{code}</span>
                <code style={{ color: "#d32f2f", minWidth: 130 }}>{key}</code>
                <span style={{ color: "#555" }}>{msg}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 8 }}>Token refresh sequence</div>
            <div style={{ display: "flex", gap: 0, flexDirection: "column" }}>
              {["Client calls POST /job with active_token", "Naukri returns 401 TOKEN_EXPIRED", "Client calls POST /job with action=refresh + refresh_token", "Naukri returns new active_token + rotated refresh_token", "Client retries the original request with new active_token"].map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 6 }}>
                  <span style={{ background: i === 1 ? "#fdecea" : i === 2 || i === 3 ? "#eef3ff" : "#e6f9f0", color: i === 1 ? "#c62828" : i === 2 || i === 3 ? "#3b5bdb" : "#0f7a45", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                  <span style={{ fontSize: 13, color: "#374151", lineHeight: 1.5 }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MCPConfigModal({ client, token, onClose }) {
  const config = {
    mcpServers: {
      "naukri-ats-integration": {
        url: "https://hiring.naukri.com/ats-integration/mcp",
        headers: { Authorization: `Bearer ${token}` },
      },
    },
  };
  const json = JSON.stringify(config, null, 2);
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(json); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const download = () => {
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "naukri-mcp-config.json"; a.click();
  };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)" }}>
      <div style={{ background: "#fff", borderRadius: 12, padding: 28, width: 540, maxHeight: "80vh", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: "#111" }}>MCP Configuration</div>
            <div style={{ color: "#6c757d", fontSize: 13 }}>For {client?.name}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#6c757d" }}>✕</button>
        </div>
        <div style={{ background: "#f8f9fa", border: "1px solid #e9ecef", borderRadius: 8, padding: 14, fontSize: 13, color: "#374151", marginBottom: 14, lineHeight: 1.6 }}>
          Share this JSON config with <strong>{client?.name}</strong>. Their AI agent or MCP client can use it to call Naukri's job integration actions — all backed by the same REST contract and token authentication.
        </div>
        <pre style={{ background: "#1e1e2e", color: "#cdd6f4", borderRadius: 8, padding: 16, fontSize: 12, flex: 1, overflowY: "auto", margin: 0, lineHeight: 1.7 }}>{json}</pre>
        <div style={{ display: "flex", gap: 8, marginTop: 16, justifyContent: "flex-end" }}>
          <button onClick={copy} style={{ ...btnSecondary }}>{copied ? "✓ Copied" : "Copy JSON"}</button>
          <button onClick={download} style={{ ...btnPrimary }}>⬇ Download config</button>
        </div>
      </div>
    </div>
  );
}

function ConnectMethodTab({ client }) {
  const isEnterpriseJPClient = client.companyType === "Enterprise JP";
  const [types, setTypes] = useState({ job: false, applies: false, recruiterActions: false });
  const [tokenState, setTokenState] = useState({ active: null, refresh: null, status: "Not Generated", generatedAt: null });
  const [revealed, setRevealed] = useState({ active: false, refresh: false });
  const [copied, setCopied] = useState({ active: false, refresh: false });
  const [showDocs, setShowDocs] = useState(false);
  const [showRecruiterDocs, setShowRecruiterDocs] = useState(false);
  const [showMCP, setShowMCP] = useState(false);
  const [regenerateConfirm, setRegenerateConfirm] = useState(false);

  const toggleType = (t) => setTypes(prev => ({ ...prev, [t]: !prev[t] }));

  const generateTokens = () => {
    setTokenState({
      active: generateToken("ntk_live"),
      refresh: generateToken("ntk_ref"),
      status: "Active",
      generatedAt: new Date().toISOString(),
    });
    setRevealed({ active: true, refresh: false });
    setRegenerateConfirm(false);
  };

  const copyToken = (key, val) => {
    navigator.clipboard?.writeText(val);
    setCopied(prev => ({ ...prev, [key]: true }));
    setTimeout(() => setCopied(prev => ({ ...prev, [key]: false })), 2000);
  };

  return (
    <div>
      {showDocs && <InfoDrawer onClose={() => setShowDocs(false)} />}
      {showRecruiterDocs && <RecruiterActionsDrawer onClose={() => setShowRecruiterDocs(false)} />}
      {showMCP && <MCPConfigModal client={client} token={tokenState.active} onClose={() => setShowMCP(false)} />}

      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 15, color: "#111", marginBottom: 6 }}>Integration types</div>
        <div style={{ color: "#6c757d", fontSize: 13, marginBottom: 16 }}>Select which data flows to enable for this client. Each type is independently configured and tokenised.</div>

        {[
          { key: "job", label: "Job postings", desc: "Sync job posts from client ATS → Naukri. Supports post, edit, repost actions.", icon: "📋" },
          { key: "applies", label: "Applications", desc: "Sync Naukri applicants to client ATS via pull (client polls our API) or push (we call client's API endpoint).", icon: "👤", soon: false },
          ...(isEnterpriseJPClient ? [{ key: "recruiterActions", label: "Recruiter actions", desc: "Client ATS sends recruiter status updates to Naukri via API. Configure status mapping below.", icon: "✅" }] : []),
        ].map(({ key, label, desc, icon, soon }) => (
          <div key={key} style={{ border: `1.5px solid ${types[key] ? "#4f46e5" : "#e9ecef"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10, background: types[key] ? "#f5f4ff" : "#fff", transition: "all 0.15s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>{label}</span>
                  {soon && <span style={{ background: "#fff8e6", color: "#a06000", borderRadius: 10, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>Coming soon</span>}
                </div>
                <div style={{ color: "#6c757d", fontSize: 13, marginTop: 2 }}>{desc}</div>
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: soon ? "not-allowed" : "pointer" }}>
                <div onClick={() => !soon && toggleType(key)} style={{ width: 40, height: 22, borderRadius: 11, background: types[key] ? "#4f46e5" : "#d1d5db", position: "relative", cursor: soon ? "not-allowed" : "pointer", transition: "background 0.2s", flexShrink: 0 }}>
                  <div style={{ position: "absolute", top: 2, left: types[key] ? 20 : 2, width: 18, height: 18, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.2)", transition: "left 0.2s" }} />
                </div>
              </label>

              {key === "job" && types.job && (
                <button onClick={() => tokenState.status === "Active" ? setRegenerateConfirm(true) : generateTokens()} style={{ ...btnPrimary, fontSize: 12, padding: "6px 14px", marginLeft: 4 }}>
                  {tokenState.status === "Active" ? "🔄 Regenerate token" : "⚡ Generate token"}
                </button>
              )}
              {key === "job" && types.job && (
                <button onClick={() => setShowDocs(true)} title="View integration guide" style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 6, cursor: "pointer", fontSize: 16, padding: "5px 9px", color: "#6c757d" }}>ⓘ</button>
              )}
              {key === "recruiterActions" && types.recruiterActions && (
                <button onClick={() => setShowRecruiterDocs(true)} title="View Recruiter Actions API guide" style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 6, cursor: "pointer", fontSize: 16, padding: "5px 9px", color: "#6c757d" }}>ⓘ</button>
              )}
            </div>

            {key === "job" && types.job && tokenState.status === "Active" && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #e2e0ff" }}>
                {regenerateConfirm && (
                  <div style={{ background: "#fff8e6", border: "1px solid #ffe5a0", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#7a5800" }}>
                    ⚠️ Regenerating will invalidate the existing token. The client will need to re-integrate.{" "}
                    <button onClick={generateTokens} style={{ color: "#c05500", fontWeight: 700, background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Confirm regenerate</button>{" "}
                    <button onClick={() => setRegenerateConfirm(false)} style={{ color: "#6c757d", background: "none", border: "none", cursor: "pointer", marginLeft: 6 }}>Cancel</button>
                  </div>
                )}
                <div style={{ display: "flex", gap: 16, marginBottom: 4, alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#374151", minWidth: 100 }}>Active token</span>
                  <Badge status="Active" />
                  <span style={{ fontSize: 11, color: "#9ca3af", marginLeft: "auto" }}>Generated {new Date(tokenState.generatedAt).toLocaleString()}</span>
                </div>
                <TokenDisplay token={tokenState.active} revealed={revealed.active} onReveal={() => setRevealed(p => ({ ...p, active: !p.active }))} onCopy={() => copyToken("active", tokenState.active)} copied={copied.active} />

                <div style={{ display: "flex", gap: 16, marginTop: 12, marginBottom: 4, alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#374151", minWidth: 100 }}>Refresh token</span>
                  <span style={{ fontSize: 11, color: "#9ca3af" }}>Longer TTL · Rotated on each use</span>
                </div>
                <TokenDisplay token={tokenState.refresh} revealed={revealed.refresh} onReveal={() => setRevealed(p => ({ ...p, refresh: !p.refresh }))} onCopy={() => copyToken("refresh", tokenState.refresh)} copied={copied.refresh} />

                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button onClick={() => setShowMCP(true)} style={{ ...btnSecondary, fontSize: 12, padding: "6px 12px" }}>⚙️ Get MCP config</button>
                  <button onClick={() => setShowDocs(true)} style={{ ...btnSecondary, fontSize: 12, padding: "6px 12px" }}>📖 View API docs</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const NAUKRI_FIELDS = [
  { key: "willingToTravel", label: "Willing to travel", type: "Single choice", options: ["Yes", "No"] },
  { key: "twoWheelerLicense", label: "Two-wheeler license", type: "Single choice", options: ["Yes", "No"] },
  { key: "languagesKnown", label: "Languages known", type: "Multiple choice", options: ["Hindi", "English", "Tamil", "Telugu", "Kannada", "Marathi", "Bengali"] },
  { key: "shiftPreference", label: "Shift preference", type: "Single choice", options: ["Day", "Night", "Rotational"] },
  { key: "englishProficiency", label: "English proficiency", type: "Single choice", options: ["Basic", "Conversational", "Fluent", "Native"] },
  { key: "noticePeriod", label: "Notice period", type: "Single choice", options: ["Immediate", "15 days", "30 days", "60 days", "90 days"] },
  { key: "currentCTC", label: "Current CTC", type: "Short answer" },
  { key: "expectedCTC", label: "Expected CTC", type: "Short answer" },
  { key: "relocate", label: "Open to relocation", type: "Single choice", options: ["Yes", "No", "Maybe"] },
];

const TYPE_ICONS = { "Single choice": "◉", "Multiple choice": "☑", "Short answer": "✏" };

function FieldPickerModal({ existingKeys, onAdd, onClose, editField }) {
  const isEdit = !!editField;
  const [clientQuestion, setClientQuestion] = useState(editField?.label || "");
  const [clientFieldName, setClientFieldName] = useState(editField?.clientFieldName || "");
  const [clientFieldType, setClientFieldType] = useState(editField?.type || "Single choice");
  const [clientFieldMandatory, setClientFieldMandatory] = useState(editField ? !!editField.mandatory : false);
  const [clientOptions, setClientOptions] = useState(editField?.options?.length ? [...editField.options] : ["", ""]);
  const [errors, setErrors] = useState({});

  const handleAdd = () => {
    const errs = {};
    if (!clientQuestion.trim()) errs.question = "Question can't be empty";
    if (!clientFieldName.trim()) errs.fieldName = "Client field name can't be empty";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onAdd({
      key: "client_" + clientFieldName.trim().replace(/\s+/g, "_").toLowerCase(),
      label: clientQuestion.trim(),
      clientFieldName: clientFieldName.trim(),
      type: clientFieldType,
      isClientField: true,
      mandatory: clientFieldMandatory,
      options: clientFieldType === "Short answer" ? [] : clientOptions.filter(o => o.trim()),
    });
  };

  const updateOption = (i, val) => setClientOptions(p => p.map((o, idx) => idx === i ? val : o));
  const addOption = () => setClientOptions(p => [...p, ""]);
  const removeOption = (i) => setClientOptions(p => p.filter((_, idx) => idx !== i));

  const overlay = { position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)" };
  const modal = { background: "#fff", borderRadius: 12, width: 520, maxHeight: "88vh", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(0,0,0,0.22)", overflow: "hidden" };
  const inp2 = { padding: "8px 12px", borderRadius: 6, fontSize: 13, color: "#374151", background: "#fff", width: "100%", boxSizing: "border-box" };

  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={{ padding: "18px 22px 14px", borderBottom: "1px solid #e9ecef", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#111" }}>{isEdit ? "Edit field" : "Add a required field"}</div>
            <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>Field added only for selected segment jobs</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#6c757d", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ overflowY: "auto", flex: 1, padding: "18px 22px" }}>
          <div style={{ background: "#f8f9fa", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "#6c757d", lineHeight: 1.6 }}>
            This question will be shown to jobseekers when applying. The answer will be mapped to the client ATS field specified below.
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Question <span style={{ color: "#9ca3af", fontWeight: 400 }}>(shown to jobseeker)</span></label>
              <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 12, color: "#374151" }}>
                <div onClick={() => setClientFieldMandatory(p => !p)} style={{ width: 36, height: 20, borderRadius: 10, background: clientFieldMandatory ? "#4f46e5" : "#d1d5db", position: "relative", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
                  <div style={{ position: "absolute", top: 2, left: clientFieldMandatory ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "left 0.2s" }} />
                </div>
                Mandatory
              </label>
            </div>
            <input value={clientQuestion} onChange={e => { setClientQuestion(e.target.value); setErrors(p => ({ ...p, question: "" })); }} placeholder="e.g. Are you willing to travel for this role?" style={{ ...inp2, border: errors.question ? "1.5px solid #ef4444" : "1px solid #d1d5db" }} />
            {errors.question && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.question}</div>}
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
              Client ATS field name <span style={{ color: "#9ca3af", fontWeight: 400 }}>(answer mapped here when sending application)</span>
            </label>
            <input value={clientFieldName} onChange={e => { setClientFieldName(e.target.value); setErrors(p => ({ ...p, fieldName: "" })); }} placeholder="e.g. travel_willingness or customField_123" style={{ ...inp2, border: errors.fieldName ? "1.5px solid #ef4444" : "1px solid #d1d5db", fontFamily: "monospace" }} />
            {errors.fieldName && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{errors.fieldName}</div>}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Question type</div>
            <div style={{ display: "flex", gap: 6 }}>
              {["Single choice", "Multiple choice", "Short answer"].map(t => (
                <button key={t} onClick={() => setClientFieldType(t)} style={{ padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: clientFieldType === t ? 600 : 400, background: clientFieldType === t ? "#4f46e5" : "#fff", color: clientFieldType === t ? "#fff" : "#374151", border: clientFieldType === t ? "1.5px solid #4f46e5" : "1.5px solid #d1d5db", cursor: "pointer" }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {clientFieldType !== "Short answer" && (
            <div style={{ marginBottom: 8 }}>
              {clientOptions.map((opt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: "#d1d5db", fontSize: 16, flexShrink: 0 }}>{clientFieldType === "Single choice" ? "○" : "☐"}</span>
                  <input value={opt} onChange={e => updateOption(i, e.target.value)} placeholder={"Option " + (i + 1)} style={{ ...inp2, border: "1px solid #d1d5db" }} />
                  {clientOptions.length > 2 && <button onClick={() => removeOption(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: 16, lineHeight: 1, flexShrink: 0 }}>×</button>}
                </div>
              ))}
              <button onClick={addOption} style={{ background: "none", border: "none", cursor: "pointer", color: "#4f46e5", fontSize: 13, fontWeight: 600, padding: 0 }}>+ Add another option</button>
            </div>
          )}
        </div>

        <div style={{ padding: "14px 22px", borderTop: "1px solid #e9ecef", display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ ...btnSecondary, fontSize: 12 }}>Cancel</button>
          <button onClick={handleAdd} style={{ ...btnPrimary, fontSize: 12 }}>{isEdit ? "Save changes" : "Add field"}</button>
        </div>
      </div>
    </div>
  );
}

function FieldTag({ field, onRemove, onEdit }) {
  const typeColor = { "Single choice": { bg: "#eef3ff", color: "#3b5bdb" }, "Multiple choice": { bg: "#f0fdf4", color: "#166534" }, "Short answer": { bg: "#fff8e6", color: "#92400e" } };
  const c = typeColor[field.type] || typeColor["Short answer"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, background: c.bg, border: "1px solid " + c.color + "33", borderRadius: 8, padding: "4px 8px 4px 10px", fontSize: 12 }}>
      <span style={{ color: c.color }}>{TYPE_ICONS[field.type]}</span>
      <span style={{ fontWeight: 600, color: c.color }}>{field.label || field.key}</span>
      {field.clientFieldName && <span style={{ color: c.color, opacity: 0.6, fontSize: 11 }}>→ {field.clientFieldName}</span>}
      {field.mandatory && <span style={{ background: c.color, color: "#fff", borderRadius: 10, padding: "0px 5px", fontSize: 10, fontWeight: 700 }}>M</span>}
      {field.isClientField && <span style={{ color: c.color, fontSize: 10, fontWeight: 600, opacity: 0.7 }}>custom</span>}
      <button onClick={onEdit} title="Edit field" style={{ background: "none", border: "none", cursor: "pointer", color: c.color, padding: "0 2px", opacity: 0.75, lineHeight: 1, display: "flex", alignItems: "center" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </button>
      <span onClick={onRemove} style={{ cursor: "pointer", color: "#9ca3af", fontWeight: 700, lineHeight: 1 }}>×</span>
    </div>
  );
}

function RuleForm({ rule, onSave, onCancel, isEdit }) {
  const [formRule, setFormRule] = useState(rule);
  const [showFieldPicker, setShowFieldPicker] = useState(false);
  const [editFieldIndex, setEditFieldIndex] = useState(null);
  const [customCategories, setCustomCategories] = useState([]);
  const [customSegments, setCustomSegments] = useState({});
  const [addingCat, setAddingCat] = useState(false);
  const [addingSeg, setAddingSeg] = useState(false);
  const [newCatInput, setNewCatInput] = useState("");
  const [newSegInput, setNewSegInput] = useState("");
  const allCategories = ["All", ...Object.keys(SEGMENTS), ...customCategories];
  const segmentsForCat = formRule.category === "All" ? [] : [...(SEGMENTS[formRule.category] || []), ...(customSegments[formRule.category] || [])];
  const allSegments = formRule.category === "All" ? [] : ["All", ...segmentsForCat];
  const sel = { padding: "7px 12px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, color: "#374151", background: "#fff" };

  const addCategory = () => {
    const v = newCatInput.trim();
    if (v && !allCategories.includes(v)) { setCustomCategories(p => [...p, v]); setFormRule(p => ({ ...p, category: v, segment: "All" })); }
    setNewCatInput(""); setAddingCat(false);
  };
  const addSegment = () => {
    const v = newSegInput.trim();
    if (v && !allSegments.includes(v)) { setCustomSegments(p => ({ ...p, [formRule.category]: [...(p[formRule.category] || []), v] })); setFormRule(p => ({ ...p, segment: v })); }
    setNewSegInput(""); setAddingSeg(false);
  };

  const addField = (field) => {
    if (editFieldIndex !== null) {
      setFormRule(p => ({ ...p, extraFields: p.extraFields.map((f, i) => i === editFieldIndex ? field : f) }));
      setEditFieldIndex(null);
    } else {
      setFormRule(p => ({ ...p, extraFields: [...p.extraFields, field] }));
    }
    setShowFieldPicker(false);
  };
  const openFieldEdit = (idx) => { setEditFieldIndex(idx); setShowFieldPicker(true); };
  const removeField = (idx) => setFormRule(p => ({ ...p, extraFields: p.extraFields.filter((_, i) => i !== idx) }));

  return (
    <div style={{ border: "1.5px solid #4f46e5", borderRadius: 10, padding: 18, background: "#f5f4ff", marginTop: 8 }}>
      {showFieldPicker && <FieldPickerModal
        existingKeys={formRule.extraFields.filter((_, i) => i !== editFieldIndex).map(f => f.key || f)}
        editField={editFieldIndex !== null ? (typeof formRule.extraFields[editFieldIndex] === "string" ? { key: formRule.extraFields[editFieldIndex], label: formRule.extraFields[editFieldIndex], type: "Short answer" } : formRule.extraFields[editFieldIndex]) : null}
        onAdd={addField}
        onClose={() => { setShowFieldPicker(false); setEditFieldIndex(null); }}
      />}

      <div style={{ fontWeight: 600, fontSize: 14, color: "#111", marginBottom: 14 }}>{isEdit ? "Edit rule" : "New integration rule"}</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Category</div>
          {addingCat ? (
            <div style={{ display: "flex", gap: 6 }}>
              <input autoFocus value={newCatInput} onChange={e => setNewCatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addCategory()} placeholder="New category name" style={{ ...sel, flex: 1 }} />
              <button onClick={addCategory} style={{ ...btnPrimary, fontSize: 12, padding: "5px 10px" }}>Add</button>
              <button onClick={() => setAddingCat(false)} style={{ ...btnSecondary, fontSize: 12, padding: "5px 8px" }}>✕</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <select value={formRule.category} onChange={e => setFormRule(p => ({ ...p, category: e.target.value, segment: "All" }))} style={{ ...sel, flex: 1 }}>
                {allCategories.map(c => <option key={c}>{c}</option>)}
              </select>
              <button onClick={() => setAddingCat(true)} title="Add category" style={{ ...btnSecondary, fontSize: 18, padding: "4px 9px", lineHeight: 1 }}>+</button>
            </div>
          )}
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Segment</div>
          {addingSeg ? (
            <div style={{ display: "flex", gap: 6 }}>
              <input autoFocus value={newSegInput} onChange={e => setNewSegInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addSegment()} placeholder="New segment name" style={{ ...sel, flex: 1 }} />
              <button onClick={addSegment} style={{ ...btnPrimary, fontSize: 12, padding: "5px 10px" }}>Add</button>
              <button onClick={() => setAddingSeg(false)} style={{ ...btnSecondary, fontSize: 12, padding: "5px 8px" }}>✕</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <select value={formRule.segment} onChange={e => setFormRule(p => ({ ...p, segment: e.target.value }))} style={{ ...sel, flex: 1 }} disabled={formRule.category === "All"}>
                {formRule.category === "All" ? <option>— all segments —</option> : allSegments.map(s => <option key={s}>{s}</option>)}
              </select>
              {formRule.category !== "All" && <button onClick={() => setAddingSeg(true)} title="Add segment" style={{ ...btnSecondary, fontSize: 18, padding: "4px 9px", lineHeight: 1 }}>+</button>}
            </div>
          )}
        </div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Apply sync rule</div>
        <div style={{ display: "flex", gap: 8 }}>
          {["ALL", "SHORTLISTED_ONLY"].map(r => (
            <button key={r} onClick={() => setFormRule(p => ({ ...p, applyRule: r }))} style={{ ...btnSecondary, fontSize: 12, padding: "6px 14px", background: formRule.applyRule === r ? "#4f46e5" : "#fff", color: formRule.applyRule === r ? "#fff" : "#374151", borderColor: formRule.applyRule === r ? "#4f46e5" : "#d1d5db" }}>
              {r === "ALL" ? "All applies" : "Shortlisted only"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 8 }}>
          Extra required fields <span style={{ color: "#9ca3af", fontWeight: 400 }}>(collected from jobseekers for this segment)</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: formRule.extraFields.length > 0 ? 10 : 0 }}>
          {formRule.extraFields.map((f, i) => (
            <FieldTag key={i} field={typeof f === "string" ? { key: f, label: f, type: "Short answer" } : f} onRemove={() => removeField(i)} onEdit={() => openFieldEdit(i)} />
          ))}
        </div>
        <button onClick={() => setShowFieldPicker(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#4f46e5", fontSize: 13, fontWeight: 600, padding: 0 }}>
          + Add field
        </button>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onSave(formRule)} style={{ ...btnPrimary, fontSize: 12, padding: "7px 16px" }}>{isEdit ? "Save changes" : "Save rule"}</button>
        <button onClick={onCancel} style={{ ...btnSecondary, fontSize: 12, padding: "7px 16px" }}>Cancel</button>
      </div>
    </div>
  );
}

function JobIntegrationTab({ client }) {
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [adding, setAdding] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const BLANK_RULE = { category: "IT", segment: "Engineering", extraFields: [], applyRule: "ALL" };

  const saveNewRule = (formRule) => {
    setRules(p => [...p, { ...formRule, id: Date.now(), active: true }]);
    setAdding(false);
  };

  const saveEditRule = (formRule) => {
    setRules(p => p.map(r => r.id === editingRuleId ? { ...r, ...formRule } : r));
    setEditingRuleId(null);
  };

  const toggleRule = (id) => setRules(p => p.map(r => r.id === id ? { ...r, active: !r.active } : r));
  const deleteRule = (id) => { setRules(p => p.filter(r => r.id !== id)); setDeleteConfirmId(null); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: "#111", marginBottom: 4 }}>Category & segment rules</div>
          <div style={{ color: "#6c757d", fontSize: 13 }}>Define which extra fields are required and which applies to sync, per category and segment.</div>
        </div>
        {!adding && !editingRuleId && (
          <button onClick={() => setAdding(true)} style={{ ...btnPrimary, fontSize: 12, padding: "7px 14px" }}>+ Add rule</button>
        )}
      </div>

      {rules.length === 0 && !adding && (
        <div style={{ textAlign: "center", padding: "48px 24px", color: "#9ca3af", border: "2px dashed #e9ecef", borderRadius: 10 }}>
          No rules configured. Add your first rule to control how applies are synced per segment.
        </div>
      )}

      {rules.map(rule => (
        <div key={rule.id}>
          {editingRuleId === rule.id ? (
            <RuleForm
              rule={{ category: rule.category, segment: rule.segment, extraFields: rule.extraFields || [], applyRule: rule.applyRule }}
              onSave={saveEditRule}
              onCancel={() => setEditingRuleId(null)}
              isEdit={true}
            />
          ) : (
            <div style={{ border: "1px solid #e9ecef", borderRadius: 10, padding: "14px 18px", marginBottom: 10, background: rule.active ? "#fff" : "#fafafa", opacity: rule.active ? 1 : 0.65, transition: "all 0.15s" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                <div style={{ minWidth: 160 }}>
                  <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>Category / Segment</div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>{rule.category} <span style={{ color: "#9ca3af" }}>›</span> {rule.segment}</div>
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>Extra required fields</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {(!rule.extraFields || rule.extraFields.length === 0)
                      ? <span style={{ fontSize: 12, color: "#9ca3af" }}>None</span>
                      : rule.extraFields.map((f, i) => {
                          const label = typeof f === "string" ? f : (f.label || f.key);
                          return <span key={i} style={{ background: "#eef3ff", color: "#3b5bdb", borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 500 }}>{label}</span>;
                        })}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>Apply sync rule</div>
                  <Badge status={rule.applyRule} />
                </div>
                <div style={{ display: "flex", gap: 6, marginLeft: "auto", alignItems: "center" }}>
                  <div onClick={() => toggleRule(rule.id)} style={{ width: 36, height: 20, borderRadius: 10, background: rule.active ? "#4f46e5" : "#d1d5db", position: "relative", cursor: "pointer", transition: "background 0.2s", flexShrink: 0 }}>
                    <div style={{ position: "absolute", top: 2, left: rule.active ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "left 0.2s" }} />
                  </div>
                  <button onClick={() => { setEditingRuleId(rule.id); setAdding(false); }} style={{ ...btnSecondary, fontSize: 12, padding: "4px 10px" }}>Edit</button>
                  {deleteConfirmId === rule.id ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff8f8", border: "1px solid #fecaca", borderRadius: 6, padding: "3px 8px" }}>
                      <span style={{ fontSize: 11, color: "#dc2626" }}>Delete?</span>
                      <button onClick={() => deleteRule(rule.id)} style={{ background: "#ef4444", border: "none", borderRadius: 4, color: "#fff", cursor: "pointer", padding: "2px 7px", fontSize: 11, fontWeight: 700 }}>Yes</button>
                      <button onClick={() => setDeleteConfirmId(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: 11 }}>No</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeleteConfirmId(rule.id)} style={{ background: "none", border: "1px solid #fecaca", borderRadius: 6, color: "#ef4444", cursor: "pointer", padding: "4px 10px", fontSize: 12 }}>Delete</button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {adding && (
        <RuleForm rule={BLANK_RULE} onSave={saveNewRule} onCancel={() => setAdding(false)} isEdit={false} />
      )}

      <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: "12px 14px", marginTop: 20, fontSize: 13, color: "#166534" }}>
        <strong>Future scope — AI field mapping:</strong> Clients will be able to pass custom fields in their job payloads. Our LLM will auto-detect matching Naukri fields or create custom questions (CQ) and maintain per-job field mappings automatically.
      </div>
    </div>
  );
}

function ConnectInfoTab({ client }) {
  const atsEntry = ATS_LIST.find(a => a.value === client.ats);
  const atsLabel = atsEntry && atsEntry.value ? atsEntry.label : "—";
  const atsRegistered = atsEntry?.registered;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {[
        ["Client name", client.name],
        ["SPOC", client.spoc],
        ["Company type", client.companyType || "—"],
        ["Status", null],
        ["Company ID", client.companyId || "—"],
        ["Onboarded", client.onboarded ? new Date(client.onboarded).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—"],
      ].map(([label, val]) => (
        <div key={label} style={{ background: "#f8f9fa", borderRadius: 8, padding: "12px 16px" }}>
          <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{label}</div>
          {label === "Status" ? <Badge status={client.status} /> : <div style={{ fontSize: 14, fontWeight: 600, color: "#111" }}>{val}</div>}
        </div>
      ))}
      <div style={{ gridColumn: "1/-1", background: "#f8f9fa", borderRadius: 8, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>ATS system</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111", display: "flex", alignItems: "center", gap: 8 }}>
            {atsLabel}
            {atsRegistered && (
              <span style={{ background: "#e6f9f0", color: "#0f7a45", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>Pre-registered</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ApplyIntegrationTab({ client, jobToken }) {
  const DEFAULT_APP_DATA = JSON.stringify({
    "Salutation": "*getCustomFieldValue|||CUSTOM-SALUTATION",
    "FirstName": "*getFirstNameAlone",
    "MiddleName": "*getMiddleNameAlone",
    "LastName": "*getLastNameAlone",
    "Gender": "*getCustomFieldValue|||CUSTOM-GENDERSEL",
    "DateOfBirth": "*getBirthDate",
    "TotalExp": "*getTotalExperience",
    "Salary": "*getCtcInLacs",
    "Currency": "*getCurrency",
    "CurrentLocation": "*getMappedCityLabel",
    "Address": "*getAddress",
    "State": "#execTernaryCond|||*getStateLabel;NotMentioned",
    "Pincode": "#execTernaryCond|||*getPinCode;111111",
    "KeySkills": "*getKeywords",
    "Email": "*getEmail",
    "Mobile": "*getMobileNo",
    "Education": "*getCompleteEducationWithCourseTypeDetails",
    "HighestEducation": "*getHighestDegreeLabel",
    "CurrEmployer": "*getCurrEmployer",
    "ExpectedCTC": "*getCustomFieldValue|||CUSTOM-EXPECTEDCTC",
    "Designation": "*getLatestDesignation",
    "WorkExperiences": {
      "CurrentCompany": { "OrganizationName": "*getCurrEmployer", "Designation": "*getLatestDesignation", "StartDate": "*getCurrentEmployerStartDate" },
      "PreviousCompany": { "OrganizationName": "*getPrevWorkExpOrganization", "Designation": "*getPrevWorkExpDesignation" },
      "OtherCompany": "*getAllOtherWorkExperiences"
    },
    "cv": { "resume": "#appendResumeIdWithCvTrackingUrl|||*getResumeId;*getCvTrackingUrl", "ResumeExtension": "*getFileExtension" },
    "QuestionaireData": "*getQuestionaire",
    "RefCode": "*getReferenceNo",
    "ApplicantID": "*getResumeId"
  }, null, 2);

  const [connMethod, setConnMethod] = useState("pull");
  const [commType, setCommType] = useState("offline");
  const [clientUrl, setClientUrl] = useState("");
  const [clientToken, setClientToken] = useState("");
  const [appDataJson, setAppDataJson] = useState(DEFAULT_APP_DATA);
  const [jsonError, setJsonError] = useState("");
  const [tokenState, setTokenState] = useState(jobToken ? { active: jobToken, status: "Active (shared from Job Integration)" } : { active: null, status: "Not Generated" });
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAppData, setShowAppData] = useState(false);
  const [saved, setSaved] = useState(false);

  const generateApplyToken = () => setTokenState({ active: generateToken("ntk_live"), status: "Active" });

  const validateJson = (val) => {
    try { JSON.parse(val); setJsonError(""); } catch(e) { setJsonError("Invalid JSON: " + e.message); }
    setAppDataJson(val);
  };

  const inp = { padding: "8px 12px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, color: "#374151", background: "#fff", width: "100%", boxSizing: "border-box" };

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#111", marginBottom: 4 }}>Connection method</div>
        <div style={{ color: "#6c757d", fontSize: 13, marginBottom: 14 }}>How will the client receive applications from Naukri?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { key: "pull", label: "Pull", desc: "Client calls Naukri's GET API to fetch applications on demand. Uses same token as Job Integration if available." },
            { key: "api", label: "API (push)", desc: "Naukri calls client's API endpoint to push applications in real-time. Requires client URL and their auth token." },
          ].map(opt => (
            <div key={opt.key} onClick={() => setConnMethod(opt.key)} style={{ border: "1.5px solid " + (connMethod === opt.key ? "#4f46e5" : "#e9ecef"), borderRadius: 10, padding: "12px 16px", cursor: "pointer", background: connMethod === opt.key ? "#f5f4ff" : "#fff", transition: "all 0.12s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid " + (connMethod === opt.key ? "#4f46e5" : "#d1d5db"), background: connMethod === opt.key ? "#4f46e5" : "#fff", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {connMethod === opt.key && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#111" }}>{opt.label}</div>
                  <div style={{ fontSize: 12, color: "#6c757d", marginTop: 2 }}>{opt.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {connMethod === "pull" && (
        <div style={{ background: "#f8f9fa", borderRadius: 10, padding: 16, marginBottom: 22, border: "1px solid #e9ecef" }}>
          <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 10 }}>Authentication token</div>
          {tokenState.active ? (
            <>
              <div style={{ fontSize: 12, color: "#6c757d", marginBottom: 8 }}>{tokenState.status}</div>
              <TokenDisplay token={tokenState.active} revealed={revealed} onReveal={() => setRevealed(p => !p)} onCopy={() => { navigator.clipboard?.writeText(tokenState.active); setCopied(true); setTimeout(() => setCopied(false), 2000); }} copied={copied} />
            </>
          ) : (
            <button onClick={generateApplyToken} style={{ ...btnPrimary, fontSize: 12, padding: "7px 14px" }}>⚡ Generate token</button>
          )}
        </div>
      )}

      {connMethod === "api" && (
        <div style={{ background: "#f8f9fa", borderRadius: 10, padding: 16, marginBottom: 22, border: "1px solid #e9ecef" }}>
          <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 12 }}>Client API details</div>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Callback URL</label>
            <input value={clientUrl} onChange={e => setClientUrl(e.target.value)} placeholder="https://client-ats.example.com/api/applications" style={inp} />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>Client auth token <span style={{ color: "#9ca3af", fontWeight: 400 }}>(we'll pass this in headers when calling their API)</span></label>
            <input value={clientToken} onChange={e => setClientToken(e.target.value)} placeholder="Bearer token provided by client" style={{ ...inp, fontFamily: "monospace" }} />
          </div>
        </div>
      )}

      <div style={{ marginBottom: 22 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#111", marginBottom: 4 }}>Communication type</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["offline", "selenium", "pull", "online"].map(t => (
            <button key={t} onClick={() => setCommType(t)} style={{ padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: commType === t ? 600 : 400, background: commType === t ? "#4f46e5" : "#fff", color: commType === t ? "#fff" : "#374151", border: commType === t ? "1.5px solid #4f46e5" : "1.5px solid #d1d5db", cursor: "pointer", transition: "all 0.12s" }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>Application data configuration</div>
            <div style={{ fontSize: 12, color: "#6c757d", marginTop: 2 }}>JSON mapping that defines how Naukri applicant fields map to client ATS fields when sending applications.</div>
          </div>
          <button onClick={() => setShowAppData(p => !p)} style={{ ...btnSecondary, fontSize: 12, padding: "5px 12px" }}>{showAppData ? "▲ Collapse" : "▼ Expand"}</button>
        </div>
        {showAppData && (
          <div style={{ marginTop: 10 }}>
            <textarea
              value={appDataJson}
              onChange={e => { validateJson(e.target.value); setSaved(false); }}
              style={{ width: "100%", minHeight: 320, fontFamily: "monospace", fontSize: 12, padding: 14, borderRadius: 8, border: jsonError ? "1.5px solid #ef4444" : "1px solid #d1d5db", background: "#1e1e2e", color: "#cdd6f4", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box" }}
            />
            {jsonError && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{jsonError}</div>}
            {!jsonError && <div style={{ color: "#0f7a45", fontSize: 12, marginTop: 4 }}>✓ Valid JSON</div>}
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12, marginTop: 24, paddingTop: 20, borderTop: "1px solid #e9ecef" }}>
        {saved && (
          <span style={{ fontSize: 13, color: "#0f7a45", display: "flex", alignItems: "center", gap: 5 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            Configuration saved
          </span>
        )}
        <button
          onClick={() => { if (!jsonError) setSaved(true); }}
          style={{ ...btnPrimary, fontSize: 13, opacity: jsonError ? 0.5 : 1, cursor: jsonError ? "not-allowed" : "pointer" }}
        >
          {saved ? "✓ Saved" : "Save configuration"}
        </button>
      </div>
    </div>
  );
}

function RecruiterActionsDrawer({ onClose }) {
  const [tab, setTab] = useState("notify");
  const actions = {
    notify: {
      label: "Send action",
      method: "POST",
      desc: "Client's ATS sends the current recruiter status to Naukri. Naukri maps it to the corresponding internal status using the configured status mapping.",
      body: `{\n  "action": "notify",\n  "clientJobRef": "ATS-1029",\n  "applicantId": "NKAP-882391",\n  "recruiterAction": "Shortlisted",\n  "actionTimestamp": "2024-07-10T09:30:00Z",\n  "actorEmail": "recruiter@company.com",\n  "notes": "Strong backend profile"\n}`,
      response: `{\n  "status": "success",\n  "applicantId": "NKAP-882391",\n  "message": "Action synced successfully"\n}`,
    },
    batch: {
      label: "Batch notify",
      method: "POST",
      desc: "Send multiple recruiter actions in a single call. Useful for bulk shortlisting or mass rejection flows in the client ATS.",
      body: `{\n  "action": "batch_notify",\n  "clientJobRef": "ATS-1029",\n  "actions": [\n    {\n      "applicantId": "NKAP-882391",\n      "recruiterAction": "Shortlisted",\n      "actionTimestamp": "2024-07-10T09:30:00Z"\n    },\n    {\n      "applicantId": "NKAP-882400",\n      "recruiterAction": "Rejected",\n      "actionTimestamp": "2024-07-10T09:31:00Z"\n    }\n  ]\n}`,
      response: `{\n  "status": "success",\n  "synced": 2,\n  "failed": 0,\n  "message": "Batch actions synced successfully"\n}`,
    },
  };
  const a = actions[tab];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex" }}>
      <div style={{ flex: 1, background: "rgba(0,0,0,0.35)" }} onClick={onClose} />
      <div style={{ width: 560, background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,0.12)", display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid #e9ecef", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, color: "#111" }}>Recruiter Actions API — Integration guide</div>
            <div style={{ color: "#6c757d", fontSize: 13, marginTop: 2 }}>Endpoint: <code style={{ background: "#f1f3f5", padding: "1px 6px", borderRadius: 4 }}>POST https://hiring.naukri.com/ats-integration/recruiter-action</code></div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#6c757d", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ padding: "16px 24px 8px" }}>
          <div style={{ background: "#fff8e6", border: "1px solid #ffe5a0", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#7a5800" }}>
            <strong>Authentication:</strong> All requests require <code>Authorization: Bearer &lt;active_token&gt;</code> — the same token used for Job Integration.
          </div>
        </div>

        <div style={{ padding: "8px 24px" }}>
          <div style={{ display: "flex", gap: 6, borderBottom: "1px solid #e9ecef" }}>
            {Object.entries(actions).map(([k, v]) => (
              <button key={k} onClick={() => setTab(k)} style={{ padding: "8px 14px", borderRadius: "6px 6px 0 0", fontSize: 13, fontWeight: tab === k ? 700 : 400, background: tab === k ? "#4f46e5" : "none", color: tab === k ? "#fff" : "#6c757d", border: "none", cursor: "pointer", marginBottom: -1 }}>
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "16px 24px", flex: 1 }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ background: "#4f46e5", color: "#fff", borderRadius: 4, padding: "2px 8px", fontSize: 12, fontWeight: 700, marginRight: 8 }}>{a.method}</span>
            <span style={{ color: "#6c757d", fontSize: 13 }}>{a.desc}</span>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 6 }}>Request body</div>
            <pre style={{ background: "#1e1e2e", color: "#cdd6f4", borderRadius: 8, padding: 14, fontSize: 12, overflowX: "auto", margin: 0, lineHeight: 1.7 }}>{a.body}</pre>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 6 }}>Success response</div>
            <pre style={{ background: "#1e2d1e", color: "#a6e3a1", borderRadius: 8, padding: 14, fontSize: 12, overflowX: "auto", margin: 0, lineHeight: 1.7 }}>{a.response}</pre>
          </div>

          <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 8 }}>Allowed recruiterAction values</div>
            {[
              ["Shortlisted", "Candidate moved to shortlist"],
              ["Rejected", "Candidate marked as not suitable"],
              ["Deleted", "Application removed from pipeline"],
              ["Downloaded", "Resume or profile downloaded"],
              ["Viewed", "Application opened and viewed"],
            ].map(([val, desc]) => (
              <div key={val} style={{ display: "flex", gap: 12, fontSize: 12, marginBottom: 6, alignItems: "flex-start" }}>
                <code style={{ background: "#eef3ff", color: "#3b5bdb", borderRadius: 4, padding: "1px 7px", fontWeight: 600, minWidth: 90 }}>{val}</code>
                <span style={{ color: "#555" }}>{desc}</span>
              </div>
            ))}
          </div>

          <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#374151", marginBottom: 8 }}>Error codes</div>
            {[
              ["401", "TOKEN_EXPIRED", "Active token expired — call refresh action on Job API"],
              ["401", "TOKEN_INVALID", "Token not recognised or revoked"],
              ["403", "ACTION_NOT_CONFIGURED", "This action type is not enabled for this client"],
              ["404", "APPLICANT_NOT_FOUND", "applicantId not found or not linked to this job"],
              ["422", "INVALID_ACTION", "recruiterAction value not in allowed list"],
            ].map(([code, key, msg]) => (
              <div key={key} style={{ display: "flex", gap: 10, fontSize: 12, marginBottom: 6, alignItems: "flex-start" }}>
                <span style={{ background: "#fdecea", color: "#c62828", borderRadius: 4, padding: "1px 7px", fontWeight: 700, minWidth: 28, textAlign: "center" }}>{code}</span>
                <code style={{ color: "#d32f2f", minWidth: 160 }}>{key}</code>
                <span style={{ color: "#555" }}>{msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const NAUKRI_STATUSES = [
  { value: "Shortlisted", label: "Shortlisted", color: "#0f7a45", bg: "#e6f9f0" },
  { value: "Rejected", label: "Rejected", color: "#c62828", bg: "#fdecea" },
  { value: "On Hold", label: "On Hold", color: "#92400e", bg: "#fff8e6" },
  { value: "Interview Scheduled", label: "Interview Scheduled", color: "#1d4ed8", bg: "#eff6ff" },
  { value: "Offer Extended", label: "Offer Extended", color: "#6d28d9", bg: "#f5f3ff" },
  { value: "Joined", label: "Joined", color: "#065f46", bg: "#d1fae5" },
  { value: "Not Interested", label: "Not Interested", color: "#374151", bg: "#f3f4f6" },
];

function RecruiterActionsTab({ client }) {
  const DEFAULT_MAPPINGS = [
    { id: 1, clientStatus: "SHORTLIST", naukriStatus: "Shortlisted" },
    { id: 2, clientStatus: "REJECT", naukriStatus: "Rejected" },
    { id: 3, clientStatus: "HOLD", naukriStatus: "On Hold" },
  ];
  const [mappings, setMappings] = useState(DEFAULT_MAPPINGS);
  const [adding, setAdding] = useState(false);
  const [newClientStatus, setNewClientStatus] = useState("");
  const [newNaukriStatus, setNewNaukriStatus] = useState("Shortlisted");
  const [clientStatusError, setClientStatusError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showDocs, setShowDocs] = useState(false);

  const addMapping = () => {
    if (!newClientStatus.trim()) { setClientStatusError("Client status can't be empty"); return; }
    setMappings(p => [...p, { id: Date.now(), clientStatus: newClientStatus.trim().toUpperCase(), naukriStatus: newNaukriStatus }]);
    setNewClientStatus(""); setNewNaukriStatus("Shortlisted"); setAdding(false); setSaved(false);
  };
  const deleteMapping = (id) => { setMappings(p => p.filter(m => m.id !== id)); setSaved(false); };
  const updateNaukriStatus = (id, val) => { setMappings(p => p.map(m => m.id === id ? { ...m, naukriStatus: val } : m)); setSaved(false); };

  const sel = { padding: "6px 10px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, color: "#374151", background: "#fff" };
  const inp = { padding: "7px 10px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, color: "#374151", background: "#fff", fontFamily: "monospace", width: "100%", boxSizing: "border-box" };

  return (
    <div>
      {showDocs && <RecruiterActionsDrawer onClose={() => setShowDocs(false)} />}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: "#111" }}>Status mapping</div>
          <div style={{ color: "#6c757d", fontSize: 13, marginTop: 3 }}>Map your ATS status values to Naukri statuses. When your ATS calls our API with a status, it is converted using this mapping before updating the candidate record.</div>
        </div>
        <button onClick={() => setShowDocs(true)} style={{ ...btnSecondary, fontSize: 12, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6, flexShrink: 0, marginLeft: 16 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          API docs
        </button>
      </div>

      <div style={{ background: "#f8f9fa", border: "1px solid #e9ecef", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#6c757d", marginTop: 14, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        One-way sync: Client ATS → Naukri only. The client sends their status via API; Naukri maps it to the corresponding Naukri status below.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 32px 1fr 36px", gap: 10, alignItems: "center", marginBottom: 8, padding: "0 4px" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.5 }}>Client ATS status</div>
        <div />
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.5 }}>Naukri status</div>
        <div />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
        {mappings.map(m => (
          <div key={m.id} style={{ display: "grid", gridTemplateColumns: "1fr 32px 1fr 36px", gap: 10, alignItems: "center", background: "#fff", border: "1px solid #e9ecef", borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ background: "#f1f3f5", borderRadius: 6, padding: "6px 10px", fontFamily: "monospace", fontSize: 13, fontWeight: 600, color: "#374151" }}>{m.clientStatus}</div>
            <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 16 }}>→</div>
            <div>
              <select value={m.naukriStatus} onChange={e => updateNaukriStatus(m.id, e.target.value)} style={{ ...sel, width: "100%" }}>
                {NAUKRI_STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
            <button onClick={() => deleteMapping(m.id)} style={{ background: "none", border: "1px solid #fecaca", borderRadius: 6, color: "#ef4444", cursor: "pointer", padding: "5px 8px", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            </button>
          </div>
        ))}
      </div>

      {adding ? (
        <div style={{ background: "#f5f4ff", border: "1.5px solid #4f46e5", borderRadius: 8, padding: "12px 14px", marginBottom: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 32px 1fr auto auto", gap: 10, alignItems: "flex-start" }}>
            <div>
              <input value={newClientStatus} onChange={e => { setNewClientStatus(e.target.value); setClientStatusError(""); }} placeholder="e.g. HIRED or stage_id_42" style={{ ...inp, border: clientStatusError ? "1.5px solid #ef4444" : "1px solid #d1d5db" }} />
              {clientStatusError && <div style={{ color: "#ef4444", fontSize: 11, marginTop: 3 }}>{clientStatusError}</div>}
            </div>
            <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 16, paddingTop: 8 }}>→</div>
            <select value={newNaukriStatus} onChange={e => setNewNaukriStatus(e.target.value)} style={{ ...sel, width: "100%" }}>
              {NAUKRI_STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <button onClick={addMapping} style={{ ...btnPrimary, fontSize: 12, padding: "6px 14px", whiteSpace: "nowrap" }}>Add</button>
            <button onClick={() => { setAdding(false); setClientStatusError(""); }} style={{ ...btnSecondary, fontSize: 12, padding: "6px 10px" }}>✕</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setAdding(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#4f46e5", fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 16 }}>
          + Add mapping
        </button>
      )}

      <div style={{ paddingTop: 16, borderTop: "1px solid #e9ecef", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
        {saved && <span style={{ fontSize: 13, color: "#0f7a45", display: "flex", alignItems: "center", gap: 5 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          Mapping saved
        </span>}
        <button onClick={() => setSaved(true)} style={{ ...btnPrimary, fontSize: 13 }}>
          {saved ? "✓ Saved" : "Save mapping"}
        </button>
      </div>
    </div>
  );
}

function ClientModal({ client, onClose }) {
  const [tab, setTab] = useState("info");
  const isEnterpriseJP = client.companyType === "Enterprise JP";
  const tabs = [
    { key: "info", label: "Connect info" },
    { key: "method", label: "Integrations" },
    { key: "jobIntegration", label: "Job integration" },
    { key: "applyIntegration", label: "Apply integration" },
    ...(isEnterpriseJP ? [{ key: "recruiterActions", label: "Recruiter actions" }] : []),
  ];
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)" }}>
      <div style={{ background: "#fff", borderRadius: 14, width: "min(920px, 96vw)", maxHeight: "90vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 80px rgba(0,0,0,0.22)" }}>
        <div style={{ padding: "22px 28px 0", borderBottom: "1px solid #e9ecef" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 20, color: "#111" }}>{client.name}</div>
              <div style={{ color: "#6c757d", fontSize: 13, marginTop: 3 }}>SPOC: {client.spoc} · {client.companyType || client.plan}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Badge status={client.status} />
              <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: "#6c757d", lineHeight: 1, marginLeft: 4 }}>✕</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            {tabs.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{ padding: "10px 18px", fontSize: 13, fontWeight: tab === t.key ? 700 : 400, background: "none", color: tab === t.key ? "#4f46e5" : "#6c757d", border: "none", borderBottom: tab === t.key ? "2.5px solid #4f46e5" : "2.5px solid transparent", cursor: "pointer", marginBottom: -1 }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ padding: "24px 28px", overflowY: "auto", flex: 1 }}>
          {tab === "info" && <ConnectInfoTab client={client} />}
          {tab === "method" && <ConnectMethodTab client={client} />}
          {tab === "jobIntegration" && <JobIntegrationTab client={client} />}
          {tab === "applyIntegration" && <ApplyIntegrationTab client={client} />}
          {tab === "recruiterActions" && <RecruiterActionsTab client={client} />}
        </div>
      </div>
    </div>
  );
}

const ATS_LIST = [
  { value: "", label: "— Select ATS (optional) —", registered: false },
  { value: "workday", label: "Workday", registered: true, desc: "Apply push via Workday Recruiting API" },
  { value: "successfactors", label: "SAP SuccessFactors", registered: true, desc: "Integrated via SF RCM Candidate API" },
  { value: "taleo", label: "Oracle Taleo", registered: true, desc: "Taleo Connect Client (TCC) integration ready" },
  { value: "icims", label: "iCIMS", registered: true, desc: "iCIMS Applicant Tracking API v2 supported" },
  { value: "greenhouse", label: "Greenhouse", registered: true, desc: "Harvest API + Webhooks pre-configured" },
  { value: "lever", label: "Lever", registered: true, desc: "Lever Postings & Opportunities API ready" },
  { value: "keka", label: "Keka HR", registered: true, desc: "Keka ATS REST API integration supported" },
  { value: "darwinbox", label: "Darwinbox", registered: true, desc: "Darwinbox Recruit API pre-configured" },
  { value: "zohorecruit", label: "Zoho Recruit", registered: true, desc: "Zoho Recruit API with OAuth2 ready" },
  { value: "freshteam", label: "Freshteam (Freshworks)", registered: true, desc: "Freshteam Recruiting API supported" },
  { value: "hrms_custom", label: "Custom / In-house HRMS", registered: false },
  { value: "other", label: "Other", registered: false },
];

function ATSTooltip({ ats }) {
  const [show, setShow] = useState(false);
  if (!ats || !ats.registered) return null;
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 6 }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <span style={{ width: 16, height: 16, borderRadius: "50%", background: "#e6f9f0", border: "1.5px solid #0f7a45", color: "#0f7a45", fontSize: 10, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "default" }}>✓</span>
      {show && (
        <div style={{ position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)", background: "#1e2d1e", color: "#a6e3a1", borderRadius: 8, padding: "8px 12px", fontSize: 12, whiteSpace: "nowrap", zIndex: 999, boxShadow: "0 4px 20px rgba(0,0,0,0.3)", lineHeight: 1.6, minWidth: 240 }}>
          <div style={{ fontWeight: 700, color: "#fff", marginBottom: 3 }}>✓ Pre-registered ATS</div>
          <div>{ats.desc}</div>
          <div style={{ marginTop: 4, color: "#86efac", fontSize: 11 }}>No additional configuration needed — we already know this ATS's apply contract and field mapping.</div>
          <div style={{ position: "absolute", bottom: -5, left: "50%", transform: "translateX(-50%)", width: 10, height: 10, background: "#1e2d1e", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
        </div>
      )}
    </span>
  );
}

function OnboardModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: "", spoc: "", companyId: "", companyType: "Regular", appId: "ni", ats: "", status: "Pending" });
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const inp = { padding: "8px 12px", borderRadius: 6, border: "1px solid #d1d5db", fontSize: 13, color: "#374151", background: "#fff", width: "100%", boxSizing: "border-box" };
  const valid = form.name.trim() && form.spoc.trim() && form.companyId.trim();
  const selectedAts = ATS_LIST.find(a => a.value === form.ats);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)" }}>
      <div style={{ background: "#fff", borderRadius: 14, width: 520, padding: 28, boxShadow: "0 24px 80px rgba(0,0,0,0.22)", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#111", marginBottom: 20 }}>Onboard new client</div>
        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Client / company name <span style={{ color: "#ef4444" }}>*</span></div>
              <input value={form.name} onChange={f("name")} placeholder="e.g. Infosys Limited" style={inp} />
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Company ID <span style={{ color: "#ef4444" }}>*</span></div>
              <input value={form.companyId} onChange={f("companyId")} placeholder="e.g. CMP-10291" style={inp} />
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>SPOC name <span style={{ color: "#ef4444" }}>*</span></div>
            <input value={form.spoc} onChange={f("spoc")} placeholder="e.g. Priya Sharma" style={inp} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>Company type</div>
              <select value={form.companyType} onChange={f("companyType")} style={inp}>
                {["Enterprise JP", "Regular"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 5 }}>App ID</div>
              <select value={form.appId} onChange={f("appId")} style={inp}>
                {["ni", "ng"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 5 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>ATS system</span>
              <span style={{ fontSize: 11, color: "#9ca3af", marginLeft: 6 }}>(optional)</span>
              {selectedAts?.registered && <ATSTooltip ats={selectedAts} />}
            </div>
            <select value={form.ats} onChange={f("ats")} style={inp}>
              {ATS_LIST.map(a => (
                <option key={a.value} value={a.value}>{a.label}{a.registered ? " ✓" : ""}</option>
              ))}
            </select>

            {selectedAts?.registered && (
              <div style={{ marginTop: 8, background: "#e6f9f0", border: "1px solid #bbf7d0", borderRadius: 8, padding: "10px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>🔌</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#0f7a45" }}>Pre-registered ATS — no configuration needed</div>
                  <div style={{ fontSize: 12, color: "#166534", marginTop: 2 }}>{selectedAts.desc}. Our system already knows this ATS's field contracts, apply push format, and auth mechanism. The client won't need to share any additional integration details.</div>
                </div>
              </div>
            )}
            {form.ats && !selectedAts?.registered && form.ats !== "" && (
              <div style={{ marginTop: 8, background: "#fff8e6", border: "1px solid #ffe5a0", borderRadius: 8, padding: "10px 14px", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>⚙️</span>
                <div style={{ fontSize: 12, color: "#7a5800" }}>Custom ATS — the client will need to provide their API contract and field mapping configuration in the Apply Integration tab after onboarding.</div>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ ...btnSecondary }}>Cancel</button>
          <button onClick={() => valid && onSave(form)} style={{ ...btnPrimary, opacity: valid ? 1 : 0.5, cursor: valid ? "pointer" : "not-allowed" }}>Onboard client</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [clients, setClients] = useState(MOCK_CLIENTS);
  const [selected, setSelected] = useState(null);
  const [onboarding, setOnboarding] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = clients.filter(c =>
    (filter === "All" || c.status === filter) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.spoc.toLowerCase().includes(search.toLowerCase()))
  );

  const addClient = (form) => {
    const c = { ...form, id: Date.now(), onboarded: null };
    setClients(p => [...p, c]);
    setOnboarding(false);
    setSelected(c);
  };

  return (
    <div style={{ fontFamily: "Inter, -apple-system, sans-serif", background: "#f5f5f7", minHeight: "100vh" }}>
      {selected && <ClientModal client={selected} onClose={() => setSelected(null)} />}
      {onboarding && <OnboardModal onClose={() => setOnboarding(false)} onSave={addClient} />}

      <div style={{ background: "#fff", borderBottom: "1px solid #e9ecef", padding: "0 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, height: 58 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#4f46e5", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontWeight: 900, fontSize: 15 }}>A</span>
            </div>
            <span style={{ fontWeight: 700, fontSize: 16, color: "#111" }}>Nexus</span>
            <span style={{ color: "#d1d5db", fontWeight: 300, fontSize: 18 }}>|</span>
            <span style={{ fontWeight: 500, fontSize: 14, color: "#6c757d" }}>ATS Connect Hub</span>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#4f46e5", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>S</div>
            <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>SPOC · Sneha Gupta</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "28px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 22 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 22, color: "#111" }}>Client integrations</div>
            <div style={{ color: "#6c757d", fontSize: 14, marginTop: 3 }}>{clients.length} clients · {clients.filter(c => c.status === "Active").length} active</div>
          </div>
          <button onClick={() => setOnboarding(true)} style={{ ...btnPrimary }}>+ Onboard client</button>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients or SPOCs…" style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13, width: 240, color: "#374151" }} />
          <div style={{ display: "flex", gap: 6 }}>
            {["All", "Active", "Pending"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{ ...btnSecondary, fontSize: 12, padding: "6px 14px", background: filter === f ? "#111" : "#fff", color: filter === f ? "#fff" : "#374151", borderColor: filter === f ? "#111" : "#d1d5db" }}>{f}</button>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e9ecef", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8f9fa", borderBottom: "1px solid #e9ecef" }}>
                {["Client", "SPOC", "Company type", "Status", "Onboarded", ""].map(h => (
                  <th key={h} style={{ padding: "12px 18px", fontSize: 12, fontWeight: 600, color: "#6c757d", textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ padding: "48px 18px", textAlign: "center", color: "#9ca3af", fontSize: 14 }}>No clients found.</td></tr>
              )}
              {filtered.map((c, i) => (
                <tr key={c.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f1f3f5" : "none", transition: "background 0.1s" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#fafafa"}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 8, background: "#eef3ff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "#4f46e5", flexShrink: 0 }}>{c.name[0]}</div>
                      <span style={{ fontWeight: 600, fontSize: 14, color: "#111" }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#374151" }}>{c.spoc}</td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#374151" }}>{c.companyType || "—"}</td>
                  <td style={{ padding: "14px 18px" }}><Badge status={c.status} /></td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#6c757d" }}>{c.onboarded ? new Date(c.onboarded).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}</td>
                  <td style={{ padding: "14px 18px" }}>
                    <button onClick={() => setSelected(c)} style={{ ...btnSecondary, fontSize: 12, padding: "6px 14px" }}>Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
