import { createContext, useContext, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

// "page": the standalone /projects/$slug page. "home": cards on the home page, which open
// the full-screen layer. "overlay": links inside that layer, which swap its project in place.
export type ProjectNavMode = "page" | "home" | "overlay";

export const ProjectNavContext = createContext<ProjectNavMode>("page");

// True while the open layer added a history entry, so closing it can step back instead.
export const overlayState = { pushed: false };

export function ProjectLink({
  slug,
  className,
  children,
  ariaLabel,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const mode = useContext(ProjectNavContext);
  const shared = {
    draggable: false,
    ...(className ? { className } : {}),
    ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
  };
  if (mode === "page") {
    return (
      <Link to="/projects/$slug" params={{ slug }} {...shared}>
        {children}
      </Link>
    );
  }
  return (
    <Link
      to="/"
      search={{ project: slug }}
      resetScroll={false}
      replace={mode === "overlay"}
      onClick={(e) => {
        if (mode === "home" && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
          overlayState.pushed = true;
        }
      }}
      {...shared}
    >
      {children}
    </Link>
  );
}
