"use client";

import { useState } from "react";
import { ListingMasthead } from "./masthead";
import { FeaturedProject } from "./featured";
import { ProjectCatalog } from "./catalog";

export function ProjectListingShell() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [active, setActive] = useState<string>("All");

  return (
    <>
      <ListingMasthead
        view={view}
        setView={setView}
        active={active}
        setActive={setActive}
      />
      <FeaturedProject />
      <ProjectCatalog view={view} />
    </>
  );
}
