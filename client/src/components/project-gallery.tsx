import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@shared/projects";
import type { Project } from "@shared/projects";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useSiteStore } from "@/store/site-store";
import { apiUrl } from "@/lib/api-url";
import { projectListSchema } from "@/lib/project-response-schema";

const filters = ["All", "SaaS", "Business", "Transport", "Healthcare", "Agency"] as const;

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className={`project-preview project-preview-${project.filter.toLowerCase()}`}
      style={{ "--project-accent": project.accent } as CSSProperties}
      aria-hidden="true"
    >
      <div className="preview-toolbar">
        <span /><span /><span />
        <div className="preview-address">deepaknishad.com / work / {project.slug}</div>
      </div>
      {project.filter === "SaaS" || project.filter === "Business" ? (
        <div className="dashboard-preview">
          <div className="dashboard-sidebar"><b>{project.shortName}</b><i /><i /><i /><i /></div>
          <div className="dashboard-main">
            <div className="dashboard-heading" />
            <div className="dashboard-cards"><i /><i /><i /></div>
            <div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="dashboard-rows"><i /><i /><i /></div>
          </div>
        </div>
      ) : (
        <div className="site-preview">
          <span className="site-preview-mark">{project.shortName}</span>
          <span className="site-preview-rule" />
          <span className="site-preview-block" />
        </div>
      )}
      <span className="preview-category">{project.category}</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const setHoveredProject = useSiteStore((state) => state.setHoveredProject);
  const setModalOpen = useSiteStore((state) => state.setModalOpen);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        setModalOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <motion.button
          type="button"
          className={`project-card${index === 0 ? " project-card-featured" : ""}`}
          initial={
            window.innerWidth >= 1024 &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? { opacity: 0, y: 22 }
              : false
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          onHoverStart={() => setHoveredProject(project.slug)}
          onHoverEnd={() => setHoveredProject(null)}
          onFocus={() => setHoveredProject(project.slug)}
          onBlur={() => setHoveredProject(null)}
          aria-label={`View project: ${project.name}`}
        >
          <ProjectPreview project={project} />
          <span className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></span>
          <span className="project-title">{project.name}<ArrowUpRight size={17} aria-hidden="true" /></span>
          <span className="project-description">{project.description}</span>
        </motion.button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="dialog-project-title">{project.name}</DialogTitle>
        <DialogDescription className="dialog-project-description">{project.description}</DialogDescription>
        <ProjectPreview project={project} />
        <div className="dialog-actions">
          {project.visitUrl ? (
            <a className="button button-primary" href={project.visitUrl} target="_blank" rel="noreferrer">
              Visit {project.name} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <a
              className="button button-primary"
              href="#contact"
              onClick={() => {
                setOpen(false);
                setModalOpen(false);
              }}
            >
              Ask me about this project <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <span className="eyebrow">{project.category}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [projectList, setProjectList] = useState<Project[]>([...projects]);
  const [projectLoadMessage, setProjectLoadMessage] = useState("");
  const visibleProjects = useMemo(
    () => filter === "All" ? projectList : projectList.filter((project) => project.filter === filter),
    [filter, projectList],
  );

  useEffect(() => {
    let active = true;
    void fetch(apiUrl("/api/projects"))
      .then(async (response) => {
        const responseText = await response.text();
        let body: unknown = null;
        if (responseText) {
          try {
            body = JSON.parse(responseText) as unknown;
          } catch (error) {
            throw new Error("The project API returned an invalid response.", { cause: error });
          }
        }
        if (!response.ok) {
          throw new Error(
            typeof body === "object" && body !== null && "message" in body &&
              typeof body.message === "string"
              ? body.message
              : "The live project list is unavailable.",
          );
        }
        const parsed = projectListSchema.safeParse(
          typeof body === "object" && body !== null && "projects" in body ? body.projects : null,
        );
        if (!parsed.success) throw new Error("The project API returned invalid project data.");
        if (parsed.data.length === 0) throw new Error("The project API returned an empty project list.");
        if (active) {
          setProjectList(parsed.data);
          setProjectLoadMessage("");
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error("Could not load live projects:", error);
        setProjectLoadMessage("Showing the supplied project list; live project data is unavailable.");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {projectLoadMessage && <p className="project-load-status" role="status">{projectLoadMessage}</p>}
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <Button
            key={item}
            size="small"
            variant={filter === item ? "primary" : "ghost"}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard project={project} index={projectList.indexOf(project)} key={project.slug} />
        ))}
      </div>
    </>
  );
}
