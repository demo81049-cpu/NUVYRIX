import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/site";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-[0_24px_48px_-28px_rgba(15,23,42,0.35)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
          {project.category}
        </span>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6 md:p-7">
        <h3 className="text-2xl font-semibold">{project.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-2 text-[15px] font-semibold text-primary-strong hover:underline"
        >
          Visit {domain}
          <ArrowUpRight size={16} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
