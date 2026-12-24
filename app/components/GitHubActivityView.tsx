"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useCanHover } from "../hooks/useCanHover";

const GITHUB_USERNAME = "kkevinsm";

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    ref_type?: string;
    action?: string;
  };
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  PHP: "#777BB4",
  "C#": "#178600",
  "C++": "#f34b7d",
  C: "#888894",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Blade: "#f7523f",
  Shell: "#89e051",
};

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function formatEventAction(event: GitHubEvent): { verb: string; repoShort: string } {
  const repoShort = event.repo.name.replace(`${GITHUB_USERNAME}/`, "");
  switch (event.type) {
    case "PushEvent":
      return { verb: "pushed to", repoShort };
    case "CreateEvent":
      return {
        verb: event.payload?.ref_type === "branch" ? "created branch in" : "created",
        repoShort,
      };
    case "WatchEvent":
      return { verb: "starred", repoShort };
    case "PullRequestEvent":
      return { verb: `${event.payload?.action || "updated"} PR in`, repoShort };
    case "IssuesEvent":
      return { verb: `${event.payload?.action || "updated"} issue in`, repoShort };
    case "ForkEvent":
      return { verb: "forked", repoShort };
    case "ReleaseEvent":
      return { verb: "released", repoShort };
    default:
      return { verb: "updated", repoShort };
  }
}

function getLevelStyle(level: 0 | 1 | 2 | 3 | 4): React.CSSProperties {
  switch (level) {
    case 4:
      return { background: "#CBEF6C", boxShadow: "0 0 8px rgba(203, 239, 108, 0.5)" };
    case 3:
      return { background: "rgba(203, 239, 108, 0.74)" };
    case 2:
      return { background: "rgba(203, 239, 108, 0.46)" };
    case 1:
      return { background: "rgba(203, 239, 108, 0.22)" };
    default:
      return { background: "rgba(255, 255, 255, 0.08)" };
  }
}

export default function GitHubActivityView() {
  const canHover = useCanHover();
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [weeks, setWeeks] = useState<ContributionDay[][]>([]);
  const [totalLast6Months, setTotalLast6Months] = useState<number>(0);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const matrixScrollRef = useRef<HTMLDivElement>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [userRes, contribRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&per_page=8`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=15`),
      ]);

      if (!userRes.ok) {
        throw new Error(`GitHub API responded with status ${userRes.status}`);
      }

      const userData: GitHubUser = await userRes.json();
      setUser(userData);

      if (contribRes.ok) {
        const contribJson = await contribRes.json();
        const allDays: ContributionDay[] = contribJson.contributions ?? [];
        const last182 = allDays.slice(-182);
        const total = last182.reduce((sum, d) => sum + d.count, 0);
        setTotalLast6Months(total);

        const grouped: ContributionDay[][] = [];
        for (let i = 0; i < last182.length; i += 7) {
          grouped.push(last182.slice(i, i + 7));
        }
        setWeeks(grouped);
      }

      if (reposRes.ok) {
        const reposData: GitHubRepo[] = await reposRes.json();
        setRepos(reposData.filter((r) => !r.fork).slice(0, 6));
      }

      if (eventsRes.ok) {
        const eventsData: GitHubEvent[] = await eventsRes.json();
        // Deduplicate consecutive identical pushes to the same repo for cleaner reading
        const deduped: GitHubEvent[] = [];
        for (const ev of eventsData) {
          const prev = deduped[deduped.length - 1];
          if (prev && prev.type === ev.type && prev.repo.name === ev.repo.name) {
            continue;
          }
          deduped.push(ev);
          if (deduped.length >= 6) break;
        }
        setEvents(deduped);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load live GitHub activity right now."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-scroll contribution matrix to the latest (rightmost) weeks on mobile/narrow viewports
  useEffect(() => {
    if (weeks.length === 0) return;
    const rafId = requestAnimationFrame(() => {
      const el = matrixScrollRef.current;
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth;
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [weeks]);

  return (
    <section
      id="github"
      className="bg-hero section-pad"
      style={{
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.14), transparent)",
        }}
      />
      <div className="section-container">
        {/* Header Split Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="github-header-grid"
          style={{ marginBottom: "2.75rem" }}
        >
          <div>
            <span
              className="font-condensed"
              style={{
                display: "inline-block",
                color: "rgba(245, 245, 247, 0.55)",
                fontSize: "0.82rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              Open Source &amp; Engineering Pulse
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.85rem)",
                fontWeight: 800,
                color: "#F5F5F7",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
              }}
            >
              GitHub <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>Activity</span>
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              gap: "0.75rem",
            }}
          >
            <p
              style={{
                color: "rgba(245, 245, 247, 0.72)",
                fontSize: "0.94rem",
                lineHeight: 1.65,
                maxWidth: "30rem",
              }}
            >
              A live view of my public engineering work across repositories,
              contributions, and recent GitHub activity.
            </p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#F5F5F7",
                fontWeight: 600,
                fontSize: "0.9rem",
                textDecoration: "none",
                width: "fit-content",
              }}
            >
              <span>github.com/{GITHUB_USERNAME}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.div>

        {/* Error State */}
        {error && (
          <div
            role="alert"
            style={{
              background: "rgba(244, 155, 139, 0.12)",
              border: "1px solid rgba(244, 155, 139, 0.42)",
              borderRadius: "1rem",
              padding: "1.25rem 1.5rem",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <div style={{ color: "#F49B8B", fontWeight: 700, fontSize: "0.92rem" }}>
                Failed to load live GitHub data
              </div>
              <div style={{ color: "rgba(245, 245, 247, 0.72)", fontSize: "0.82rem", marginTop: 2 }}>
                {error}
              </div>
            </div>
            <button
              type="button"
              onClick={loadData}
              style={{
                background: "#CBEF6C",
                color: "#0F0F12",
                border: "none",
                borderRadius: 9999,
                padding: "9px 20px",
                minHeight: 44,
                fontSize: "0.82rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Top 3-Column Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="github-stats-grid"
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
            marginBottom: "2rem",
          }}
        >
          <div className="github-stat-cell">
            <div
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.1,
              }}
            >
              {loading ? "..." : totalLast6Months.toLocaleString()}
            </div>
            <div style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.8rem", marginTop: 6 }}>
              contributions in the last 6 months
            </div>
          </div>

          <div className="github-stat-cell">
            <div
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 800,
                color: "#F5F5F7",
                lineHeight: 1.1,
              }}
            >
              {loading ? "..." : (user?.public_repos ?? 0)}
            </div>
            <div style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.8rem", marginTop: 6 }}>
              public repositories
            </div>
          </div>

          <div className="github-stat-cell">
            <div
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 800,
                color: "#F5F5F7",
                lineHeight: 1.1,
              }}
            >
              {loading ? "..." : (user?.followers ?? 0)}
            </div>
            <div style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.8rem", marginTop: 6 }}>
              followers
            </div>
          </div>
        </motion.div>

        {/* 26-Week Contribution Matrix Heatmap */}
        <motion.div
          data-snow
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: "#131317",
            border: "1px solid rgba(255, 255, 255, 0.11)",
            borderRadius: "1.15rem",
            padding: "1.65rem 1.75rem",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "1.25rem",
            }}
          >
            <span
              className="font-condensed"
              style={{
                color: "rgba(245, 245, 247, 0.65)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Contribution Matrix · Last 26 Weeks
            </span>
            <span
              style={{
                color: hoveredDay ? "#CBEF6C" : "rgba(245, 245, 247, 0.58)",
                fontSize: "0.78rem",
                fontWeight: 500,
                minHeight: "1.2rem",
              }}
            >
              {hoveredDay
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? "" : "s"} on ${hoveredDay.date}`
                : "Tap or hover a square to inspect daily activity"}
            </span>
          </div>

          {loading ? (
            <div
              style={{
                height: 112,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(245, 245, 247, 0.62)",
                fontSize: "0.85rem",
              }}
            >
              Loading contribution matrix...
            </div>
          ) : weeks.length === 0 ? (
            <div
              style={{
                height: 112,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(245, 245, 247, 0.62)",
                fontSize: "0.85rem",
              }}
            >
              No contribution data available.
            </div>
          ) : (
            <div ref={matrixScrollRef} style={{ overflowX: "auto", paddingBottom: "0.25rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "0.65rem",
                  minWidth: "680px",
                }}
              >
                {weeks.map((week, wIdx) => (
                  <div
                    key={wIdx}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                    }}
                  >
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => setHoveredDay(day)}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onBlur={() => setHoveredDay(null)}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        style={{
                          width: 11,
                          height: 11,
                          borderRadius: 2.5,
                          border: "none",
                          padding: 0,
                          transition: "transform 0.15s ease",
                          ...getLevelStyle(day.level),
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Bottom 2-Column Split: Recently Updated (Left) + Recent Activity (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="github-bottom-grid"
        >
          {/* Left Panel: Recently Updated Repositories */}
          <div
            data-snow
            style={{
              background: "#131317",
              border: "1px solid rgba(255, 255, 255, 0.11)",
              borderRadius: "1.15rem",
              padding: "1.65rem",
            }}
          >
            <div
              className="font-condensed"
              style={{
                color: "rgba(245, 245, 247, 0.62)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                paddingBottom: "1rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: "1.25rem",
              }}
            >
              Recently Updated
            </div>

            {loading ? (
              <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.86rem" }}>
                Loading repositories...
              </p>
            ) : repos.length === 0 ? (
              <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.86rem" }}>
                No public repositories found.
              </p>
            ) : (
              <div className="github-repos-grid">
                {repos.map((repo) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={canHover ? { x: 4 } : undefined}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "0.6rem",
                      padding: "1rem 0",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      textDecoration: "none",
                      transition: "border-color 0.2s ease",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "0.5rem",
                        }}
                      >
                        <span
                          style={{
                            color: "#F5F5F7",
                            fontWeight: 700,
                            fontSize: "0.92rem",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {repo.name}
                        </span>
                        <span
                          aria-hidden="true"
                          style={{ color: "rgba(245, 245, 247, 0.55)", fontSize: "0.85rem", flexShrink: 0 }}
                        >
                          ↗
                        </span>
                      </div>
                      {repo.description && (
                        <p
                          style={{
                            color: "rgba(245, 245, 247, 0.62)",
                            fontSize: "0.78rem",
                            lineHeight: 1.55,
                            marginTop: "0.4rem",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {repo.description}
                        </p>
                      )}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                        marginTop: "0.25rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          color: "rgba(245, 245, 247, 0.65)",
                          fontSize: "0.74rem",
                        }}
                      >
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background:
                              (repo.language && LANGUAGE_COLORS[repo.language]) || "#A5A1F5",
                            display: "inline-block",
                          }}
                        />
                        {repo.language || "Code"}
                      </span>
                      <span style={{ color: "rgba(245, 245, 247, 0.55)", fontSize: "0.7rem" }}>
                        {formatRelativeTime(repo.pushed_at)}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel: Recent Public Activity */}
          <div
            data-snow
            style={{
              background: "#131317",
              border: "1px solid rgba(255, 255, 255, 0.11)",
              borderRadius: "1.15rem",
              padding: "1.65rem",
            }}
          >
            <div
              className="font-condensed"
              style={{
                color: "rgba(245, 245, 247, 0.62)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                paddingBottom: "1rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                marginBottom: "0.75rem",
              }}
            >
              Recent Activity
            </div>

            {loading ? (
              <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.86rem", paddingTop: "0.5rem" }}>
                Loading recent events...
              </p>
            ) : events.length === 0 ? (
              <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.86rem", paddingTop: "0.5rem" }}>
                No recent public activity found.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {events.map((ev) => {
                  const { verb, repoShort } = formatEventAction(ev);
                  return (
                    <motion.a
                      key={ev.id}
                      href={`https://github.com/${ev.repo.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={canHover ? { x: 4 } : undefined}
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.85rem",
                        padding: "0.9rem 0",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                        textDecoration: "none",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          color: "#F5F5F7",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.68rem",
                          fontWeight: 700,
                          fontFamily: "monospace",
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        &lt;/&gt;
                      </span>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            color: "rgba(245, 245, 247, 0.78)",
                            fontSize: "0.84rem",
                            lineHeight: 1.45,
                            wordBreak: "break-word",
                          }}
                        >
                          {verb}{" "}
                          <strong style={{ color: "#F5F5F7", fontWeight: 700 }}>
                            {repoShort}
                          </strong>
                        </div>
                        <div
                          style={{
                            color: "rgba(245, 245, 247, 0.55)",
                            fontSize: "0.74rem",
                            marginTop: 3,
                          }}
                        >
                          {formatRelativeTime(ev.created_at)}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
