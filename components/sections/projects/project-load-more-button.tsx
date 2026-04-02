export function ProjectLoadMoreButton({
  remainingProjects,
  onClick,
}: {
  remainingProjects: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-lg border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(34,211,238,0.14),rgba(34,211,238,0.08))] px-6 py-3 text-sm font-semibold text-cyan-100 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:border-cyan-300/60 hover:bg-[linear-gradient(180deg,rgba(34,211,238,0.2),rgba(34,211,238,0.12))] hover:text-white"
    >
      More projects
      <span className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs text-white/75 transition duration-300 group-hover:text-white">
        {remainingProjects} left
      </span>
    </button>
  );
}
