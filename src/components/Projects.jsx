import { useEffect, useMemo, useState } from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";

const API = `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&direction=desc&per_page=100`;

const LANG_COLORS = {
  JavaScript: "#f7df1e",
  HTML: "#e34f26",
  CSS: "#3b82f6",
  TypeScript: "#3178c6",
  Python: "#3776ab",
  Default: "#22d3ee",
};

const accentFor = (language) => LANG_COLORS[language] || LANG_COLORS.Default;

const humanize = (name) =>
  name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();

function fromRepo(repo) {
  const updated = repo.updated_at ? new Date(repo.updated_at) : null;

  return {
    title: humanize(repo.name),
    category: repo.language || "GitHub",
    description:
      repo.description ||
      "A public repository from my GitHub — open the source to read the code.",
    tags: [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 4),
    live:
      typeof repo.homepage === "string" && repo.homepage.startsWith("http")
        ? repo.homepage
        : "",
    code: repo.html_url,
    accent: accentFor(repo.language),
    year: updated ? String(updated.getFullYear()) : "",
    updated: updated
      ? updated.toLocaleDateString("en-GB", { month: "short", year: "numeric" })
      : "",
    stars: repo.stargazers_count || 0,
  };
}

/** Fetches the public repos once, falling back to the featured project. */
function useRepositories() {
  const [state, setState] = useState({
    repos: profile.projects,
    loading: true,
    live: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    let cancelled = false;

    fetch(API, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
        return response.json();
      })
      .then((list) => {
        if (cancelled || !Array.isArray(list)) return;
        const repos = list
          .filter((repo) => !repo.fork)
          .map(fromRepo)
          .filter((repo) => repo.title);

        setState({
          repos: repos.length ? repos : profile.projects,
          loading: false,
          live: repos.length > 0,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setState({ repos: profile.projects, loading: false, live: false });
        }
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return state;
}

function ProjectCard({ project, index }) {
  const handleSpotlight = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <Reveal
      as="article"
      className="project card"
      delay={index * 60}
      style={{ "--accent": project.accent }}
      onMouseMove={handleSpotlight}
    >
      <div className="project__cover" aria-hidden="true">
        <span className="project__glyph">{project.title.slice(0, 2).toUpperCase()}</span>
        {project.year && <span className="project__year">{project.year}</span>}
      </div>

      <div className="project__body">
        <p className="project__category">{project.category}</p>
        <h3 className="project__title">{project.title}</h3>
        <p className="project__desc">{project.description}</p>

        <ul className="project__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {(project.updated || project.stars > 0) && (
          <p className="project__meta">
            {project.updated && <span>Updated {project.updated}</span>}
            {project.stars > 0 && (
              <span>
                ★ {project.stars} star{project.stars === 1 ? "" : "s"}
              </span>
            )}
          </p>
        )}

        <div className="project__links">
          {project.live && (
            <a className="project__link" href={project.live} target="_blank" rel="noreferrer">
              Live demo
              <Icon name="external" size={15} />
            </a>
          )}
          {project.code && (
            <a className="project__link" href={project.code} target="_blank" rel="noreferrer">
              Source
              <Icon name="github" size={15} />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function Skeleton() {
  return (
    <div className="project project--skeleton card" aria-hidden="true">
      <div className="project__cover" />
      <div className="project__body">
        <span className="skeleton-line skeleton-line--sm" />
        <span className="skeleton-line skeleton-line--lg" />
        <span className="skeleton-line" />
        <span className="skeleton-line" />
      </div>
      <span className="skeleton-sweep" />
    </div>
  );
}

export default function Projects() {
  const { repos, loading, live } = useRepositories();
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(9);

  const categories = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      counts.set(repo.category, (counts.get(repo.category) || 0) + 1);
    });

    return [
      "All",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name]) => name)
        .slice(0, 6),
    ];
  }, [repos]);

  const filtered = repos.filter(
    (repo) => filter === "All" || repo.category === filter
  );
  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <div>
            <p className="eyebrow">05 — Selected work</p>
            <h2 className="section-title">
              My <span className="text-gradient">GitHub projects</span>
            </h2>
          </div>
          <p className="section-sub section-sub--right">
            Loaded straight from my public GitHub profile,{" "}
            <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">
              @{profile.githubUser}
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="filters" delay={60}>
          <div className="filters__row" role="group" aria-label="Filter projects by language">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                className={`filter${filter === category ? " is-active" : ""}`}
                onClick={() => {
                  setFilter(category);
                  setVisibleCount(9);
                }}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="filters__count">
            {loading
              ? "Loading repositories…"
              : `${filtered.length} project${filtered.length === 1 ? "" : "s"}`}
          </span>
        </Reveal>

        <div className="projects" aria-busy={loading}>
          {loading ? (
            <>
              <Skeleton />
              <Skeleton />
              <Skeleton />
            </>
          ) : (
            visible.map((project, index) => (
              <ProjectCard key={`${project.title}-${project.code}`} project={project} index={index} />
            ))
          )}
        </div>

        {!loading && remaining > 0 && (
          <div className="projects__more">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setVisibleCount((count) => count + 9)}
            >
              Show more projects
              <span className="projects__more-count">{remaining} left</span>
            </button>
          </div>
        )}

        <div className="projects__footer">
          <p className="projects__note">
            {live
              ? "Live from github.com — repositories without a description show a short default note."
              : "The GitHub feed could not be reached just now, so my featured project is shown instead."}
          </p>
          <a className="btn btn--ghost btn--sm" href={profile.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={16} />
            See every repository
          </a>
        </div>
      </div>
    </section>
  );
}
