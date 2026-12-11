import { useMemo, useState } from "react";
import { Activity, ArrowDownToLine, Bell, Check, ChevronDown, CircleHelp, LockKeyhole, RotateCcw, Save, ShieldCheck, Users } from "lucide-react";
import { alternateRoles, permissionGroups, primaryRoles } from "./data";
import { PermissionMatrix } from "./components/PermissionMatrix";
import type { PermissionKey, Role } from "./types";

type Dataset = "primary" | "alternate";

function cloneRoles(roles: Role[]): Role[] {
  return roles.map((role) => ({ ...role, permissions: { ...role.permissions } }));
}

export default function App() {
  const [dataset, setDataset] = useState<Dataset>("primary");
  const [roles, setRoles] = useState<Role[]>(() => cloneRoles(primaryRoles));
  const [savedRoles, setSavedRoles] = useState<Role[]>(() => cloneRoles(primaryRoles));
  const [selectedRoleId, setSelectedRoleId] = useState("admin");
  const [showChanges, setShowChanges] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [notice, setNotice] = useState("");

  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? roles[0];
  const changedCount = useMemo(() => {
    let count = 0;
    roles.forEach((role) => {
      const saved = savedRoles.find((item) => item.id === role.id);
      if (!saved) return;
      (Object.keys(role.permissions) as PermissionKey[]).forEach((key) => {
        if (role.permissions[key] !== saved.permissions[key]) count += 1;
      });
    });
    return count;
  }, [roles, savedRoles]);

  const togglePermission = (roleId: string, permission: PermissionKey) => {
    setRoles((current) => current.map((role) =>
      role.id === roleId
        ? { ...role, permissions: { ...role.permissions, [permission]: !role.permissions[permission] } }
        : role
    ));
    setNotice("");
  };

  const saveChanges = () => {
    setStatus("loading");
    setNotice("");
    window.setTimeout(() => {
      setSavedRoles(cloneRoles(roles));
      setStatus("idle");
      setNotice("Your permission changes have been saved in this demo.");
    }, 450);
  };

  const resetChanges = () => {
    setRoles(cloneRoles(savedRoles));
    setNotice("Unsaved changes have been reset.");
  };

  const changeDataset = (next: Dataset) => {
    const nextRoles = next === "primary" ? primaryRoles : alternateRoles;
    setDataset(next);
    setRoles(cloneRoles(nextRoles));
    setSavedRoles(cloneRoles(nextRoles));
    setSelectedRoleId(nextRoles[0]?.id ?? "");
    setNotice("Sample dataset changed successfully.");
    setStatus("idle");
  };

  const simulateError = () => {
    setStatus("error");
    setNotice("Unable to load permissions. Please try again.");
  };

  const retry = () => {
    setStatus("loading");
    setNotice("");
    window.setTimeout(() => {
      setStatus("idle");
      setNotice("Permissions loaded successfully.");
    }, 500);
  };

  const exportSummary = () => {
    const lines = ["Role,View,Create,Edit,Delete,Export"];
    roles.forEach((role) => {
      const p = role.permissions;
      lines.push([role.name, p.view, p.create, p.edit, p.delete, p.export].join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "permission-summary.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Permission summary exported as CSV.");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><ShieldCheck size={21} /></span><span>access<span className="brand-light">hub</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch"><span className="workspace-avatar">N</span><span><b>Northstar Studio</b><small>Free plan</small></span><ChevronDown size={16} /></button>
        <nav aria-label="Main navigation">
          <a href="#overview"><Activity size={17} /> Overview</a>
          <a href="#team"><Users size={17} /> Team members</a>
          <a className="active" href="#permissions" aria-current="page"><LockKeyhole size={17} /> Roles & permissions</a>
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={19}/><b>Need a hand?</b><p>Visit our help centre for tips on managing access.</p><a href="mailto:help@example.com">Get support →</a></div><div className="profile"><div className="profile-avatar">SC</div><span><b>Sam Carter</b><small>Workspace admin</small></span><ChevronDown size={15}/></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Settings <span>/</span> <b>Roles & permissions</b></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i /></button></header>
        <section className="page-heading">
          <div><div className="eyebrow">WORKSPACE SETTINGS</div><h1>Roles & permissions</h1><p>Manage what each role can see and do across your workspace.</p></div>
          <button className="secondary-button" onClick={exportSummary}><ArrowDownToLine size={16}/> Export CSV</button>
        </section>

        <section className="stats-grid" aria-label="Permission overview">
          <article className="stat-card"><div className="stat-icon violet"><Users size={18}/></div><span>Active roles</span><strong>{roles.length}</strong><small>Across this workspace</small></article>
          <article className="stat-card"><div className="stat-icon blue"><ShieldCheck size={18}/></div><span>Available permissions</span><strong>5</strong><small>Across 2 resource groups</small></article>
          <article className="stat-card"><div className="stat-icon green"><Check size={18}/></div><span>Pending changes</span><strong>{changedCount}</strong><small>{changedCount === 1 ? "1 permission modified" : "Permissions modified"}</small></article>
        </section>

        <section className="content-card" id="permissions">
          <div className="card-toolbar">
            <div><h2>Role access</h2><p>Select a role to view and update its permissions.</p></div>
            <label className="dataset-control">DEMO DATASET
              <select value={dataset} onChange={(event) => changeDataset(event.target.value as Dataset)} aria-label="Choose sample dataset">
                <option value="primary">Northstar Studio</option><option value="alternate">Project workspace</option>
              </select>
            </label>
          </div>

          <div className="role-list" role="tablist" aria-label="Select a role">
            {roles.map((role) => (
              <button key={role.id} role="tab" aria-selected={selectedRole?.id === role.id} className={`role-tab ${selectedRole?.id === role.id ? "selected" : ""}`} onClick={() => setSelectedRoleId(role.id)}>
                <span className={`role-avatar ${role.color}`}>{role.initials}</span><span className="role-copy"><b>{role.name}</b><small>{role.description}</small></span><span className="role-arrow">›</span>
              </button>
            ))}
          </div>

          {status === "error" ? (
            <div className="state-panel error-panel" role="alert"><div className="state-symbol">!</div><h3>Something went wrong</h3><p>{notice}</p><button className="primary-button" onClick={retry}>Try again</button></div>
          ) : status === "loading" ? (
            <div className="state-panel" role="status"><div className="spinner"/><h3>Loading permissions</h3><p>Please wait while we load the role settings.</p></div>
          ) : (
            <PermissionMatrix roles={roles} groups={permissionGroups} selectedRoleId={selectedRole?.id ?? ""} onToggle={togglePermission} />
          )}

          {status === "idle" && showChanges && changedCount > 0 && (
            <div className="change-panel"><div className="change-heading"><span><Activity size={17}/> <b>Unsaved changes</b></span><button onClick={() => setShowChanges(false)} aria-label="Hide changes">×</button></div><p>You have made {changedCount} permission change{changedCount === 1 ? "" : "s"}. Save to keep your updates in this demo.</p><button className="text-button" onClick={() => setShowChanges(false)}>Hide summary</button></div>
          )}
          {notice && status === "idle" && <div className="notice" role="status"><Check size={16}/>{notice}</div>}
          <div className="card-footer"><span><span className="secure-dot"/> Changes are securely previewed locally</span><div><button className="secondary-button" onClick={resetChanges} disabled={changedCount === 0}><RotateCcw size={15}/> Reset</button><button className="primary-button" onClick={saveChanges} disabled={changedCount === 0 || status !== "idle"}><Save size={15}/> Save changes</button></div></div>
        </section>

        <div className="demo-tools"><div><b>Assessment demo controls</b><span>Test loading, error and reusable data states.</span></div><div><button onClick={retry}>Simulate loading</button><button onClick={simulateError}>Simulate error</button><button onClick={() => { setStatus("idle"); setNotice(""); }}>Clear state</button></div></div>
        <footer className="footer">© 2026 AccessHub <span>Built for a simulated environment · No real access is changed</span></footer>
      </main>
    </div>
  );
}
