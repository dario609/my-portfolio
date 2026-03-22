interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
}

export function SectionHeading({ title, eyebrow }: SectionHeadingProps) {
  return (
    <div className="flex w-full items-center gap-4">
      <div className="space-y-2">
        {eyebrow ? <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-300/80">{eyebrow}</p> : null}
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-purple-500 via-pink-500 to-transparent" />
    </div>
  );
}
