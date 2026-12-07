import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, LogOut, Plus, Save } from "lucide-react";
import { brand } from "@shared/brand";
import { projects as seedProjects } from "@shared/projects";
import type { Project } from "@shared/projects";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/api-url";

type AdminAccount = { id: string; email: string };
type AdminProject = Project & { _id: string; visitUrl?: string };
type AdminMessage = {
  _id: string;
  name: string;
  email: string;
  project: string;
  createdAt: string;
  emailNotification: { status: string };
  readAt?: string;
};
type ProjectDraft = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  description: string;
  accent: string;
  filter: string;
  visitUrl: string;
};
type ApiResult<T> = T & { message?: string };

const blankDraft: ProjectDraft = {
  slug: "",
  name: "",
  shortName: "",
  category: "",
  description: "",
  accent: "#3B82F6",
  filter: "Business",
  visitUrl: "",
};
const projectCategories = [
  "SaaS Application",
  "Business Management Software",
  "Business Website",
  "Transport Website",
  "Healthcare Website",
  "Agency Website",
] as const;
const projectFilters = ["SaaS", "Business", "Transport", "Healthcare", "Agency"] as const;

async function requestJson<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const result = (await response.json()) as ApiResult<T>;
  if (!response.ok) throw new Error(result.message ?? `Request failed (${response.status}).`);
  return result;
}

export function AdminPanel() {
  const [admin, setAdmin] = useState<AdminAccount | null>(null);
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [draft, setDraft] = useState<ProjectDraft>(blankDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const loadDashboard = useCallback(async () => {
    const session = await requestJson<{ admin: AdminAccount }>("/api/admin/session");
    const [projectResult, messageResult] = await Promise.all([
      requestJson<{ projects: AdminProject[] }>("/api/admin/projects"),
      requestJson<{ messages: AdminMessage[] }>("/api/admin/messages?limit=50"),
    ]);
    setAdmin(session.admin);
    setProjects(projectResult.projects);
    setMessages(messageResult.messages);
  }, []);

  useEffect(() => {
    void loadDashboard().catch(() => setAdmin(null));
  }, [loadDashboard]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await requestJson<{ admin: AdminAccount }>("/api/admin/session", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAdmin(result.admin);
      setPassword("");
      await loadDashboard();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const payload = {
        ...draft,
        visitUrl: draft.visitUrl || undefined,
      };
      if (editingId) {
        await requestJson(`/api/admin/projects/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setNotice("Project changes saved.");
      } else {
        await requestJson("/api/admin/projects", { method: "POST", body: JSON.stringify(payload) });
        setNotice("Project added.");
      }
      setDraft(blankDraft);
      setEditingId(null);
      await loadDashboard();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Project could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  async function markRead(id: string) {
    setError("");
    try {
      await requestJson(`/api/admin/messages/${id}/read`, { method: "PATCH", body: "{}" });
      setMessages((items) => items.map((item) => item._id === id ? { ...item, readAt: new Date().toISOString() } : item));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Message could not be updated.");
    }
  }

  async function signOut() {
    setError("");
    try {
      const response = await fetch(apiUrl("/api/admin/session"), {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Could not sign out. Please try again.");
      setAdmin(null);
      setProjects([]);
      setMessages([]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not sign out.");
    }
  }

  if (!admin) {
    return (
      <main className="admin-page" id="main">
        <a className="admin-back-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to portfolio</a>
        <section className="admin-card">
          <p className="eyebrow">PRIVATE AREA</p>
          <h1>Admin sign in</h1>
          <p>Sign in with the admin account configured on the server.</p>
          <form onSubmit={signIn} className="admin-form">
            <label className="form-field"><span>Email</span><input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label className="form-field"><span>Password</span><input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            {error && <p className="form-status form-status-error" role="alert">{error}</p>}
            <Button disabled={busy}>{busy ? "Signing in..." : "Sign in"}</Button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page" id="main">
      <header className="admin-header">
        <div><p className="eyebrow">PORTFOLIO ADMIN</p><h1>Manage your work</h1><p>{admin.email}</p></div>
        <div className="admin-header-actions">
          <a className="button button-quiet" href="/"><ArrowLeft size={14} aria-hidden="true" /> Portfolio</a>
          <Button variant="secondary" onClick={signOut}><LogOut size={14} aria-hidden="true" /> Sign out</Button>
        </div>
      </header>
      {error && <p className="admin-alert" role="alert">{error}</p>}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <div className="admin-grid">
        <section className="admin-card">
          <div className="admin-card-heading"><div><p className="eyebrow">PROJECTS · {projects.length}</p><h2>Portfolio projects</h2></div><Button size="small" variant="secondary" onClick={() => { setEditingId(null); setDraft(blankDraft); }}><Plus size={14} /> New</Button></div>
          <div className="admin-project-list">
            {projects.map((project) => (
              <article className="admin-project-row" key={project._id}>
                <span className="admin-project-color" style={{ backgroundColor: project.accent }} />
                <div><strong>{project.name}</strong><small>{project.category}</small></div>
                <Button size="small" variant="ghost" onClick={() => {
                  setEditingId(project._id);
                  setDraft({
                    slug: project.slug,
                    name: project.name,
                    shortName: project.shortName,
                    category: project.category,
                    description: project.description,
                    accent: project.accent,
                    filter: project.filter,
                    visitUrl: project.visitUrl ?? "",
                  });
                }}>Edit</Button>
              </article>
            ))}
            {projects.length === 0 && <p className="admin-empty">No projects returned from MongoDB. Run the project seed command after configuring the database.</p>}
          </div>
          <details className="admin-seed-details">
            <summary>View supplied project titles</summary>
            <ul>{seedProjects.map((project) => <li key={project.slug}>{project.name}</li>)}</ul>
          </details>
        </section>

        <section className="admin-card">
          <p className="eyebrow">{editingId ? "EDIT PROJECT" : "ADD PROJECT"}</p>
          <h2>{editingId ? "Update project details" : "Create a project"}</h2>
          <form className="admin-form" onSubmit={saveProject}>
            {([
              ["name", "Project name"],
              ["slug", "URL slug"],
              ["shortName", "Short label"],
              ["category", "Project category"],
              ["filter", "Filter group"],
              ["accent", "Accent color"],
              ["visitUrl", "Live website URL (optional)"],
            ] as const).map(([field, label]) => (
              <label className="form-field" key={field}>
                <span>{label}</span>
                {field === "category" ? (
                  <select
                    required
                    value={draft.category}
                    onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                  >
                    <option value="">Choose a category</option>
                    {projectCategories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                ) : field === "filter" ? (
                  <select
                    required
                    value={draft.filter}
                    onChange={(event) => setDraft((current) => ({ ...current, filter: event.target.value }))}
                  >
                    {projectFilters.map((filter) => <option key={filter}>{filter}</option>)}
                  </select>
                ) : (
                  <input
                    type={field === "visitUrl" ? "url" : "text"}
                    required={field !== "visitUrl"}
                    value={draft[field]}
                    onChange={(event) => setDraft((current) => ({ ...current, [field]: event.target.value }))}
                  />
                )}
              </label>
            ))}
            <label className="form-field"><span>Project description</span><textarea rows={4} required minLength={10} value={draft.description} onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))} /></label>
            <Button disabled={busy}><Save size={14} aria-hidden="true" /> {busy ? "Saving..." : "Save project"}</Button>
          </form>
        </section>
      </div>

      <section className="admin-card admin-messages">
        <p className="eyebrow">INBOX · {messages.length}</p>
        <h2>Contact messages</h2>
        <div className="admin-message-list">
          {messages.map((message) => (
            <article className={`admin-message${message.readAt ? " is-read" : ""}`} key={message._id}>
              <div className="admin-message-heading"><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a><time dateTime={message.createdAt}>{new Date(message.createdAt).toLocaleDateString()}</time></div>
              <p>{message.project}</p>
              <small>Email notification: {message.emailNotification.status}</small>
              {!message.readAt && <Button size="small" variant="ghost" onClick={() => void markRead(message._id)}>Mark as read</Button>}
            </article>
          ))}
          {messages.length === 0 && <p className="admin-empty">No contact messages yet.</p>}
        </div>
      </section>
      <footer className="admin-footer">{brand.name} · portfolio administration</footer>
    </main>
  );
}
