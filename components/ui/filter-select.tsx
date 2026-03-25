"use client";

import { ChevronDown } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";

interface FilterSelectOption {
  value: string;
  label: string;
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: Array<string | FilterSelectOption>;
  onChange: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  menuClassName?: string;
}

function normalizeOptions(options: Array<string | FilterSelectOption>): FilterSelectOption[] {
  return options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  onOpenChange,
  className,
  menuClassName,
}: FilterSelectProps) {
  const id = useId();
  const listboxId = `${id}-listbox`;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const normalizedOptions = useMemo(() => normalizeOptions(options), [options]);
  const selectedIndex = Math.max(
    normalizedOptions.findIndex((option) => option.value === value),
    0,
  );
  const selectedOption = normalizedOptions[selectedIndex] ?? normalizedOptions[0];

  useEffect(() => {
    setHighlightedIndex(selectedIndex);
  }, [selectedIndex]);

  useEffect(() => {
    onOpenChange?.(open);
  }, [onOpenChange, open]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const target = optionRefs.current[highlightedIndex] ?? optionRefs.current[selectedIndex];
    target?.focus();
  }, [highlightedIndex, open, selectedIndex]);

  const commitValue = (nextValue: string) => {
    onChange(nextValue);
    setOpen(false);
  };

  const openMenu = () => {
    setHighlightedIndex(selectedIndex);
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (["Enter", " ", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      openMenu();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu();
      setHighlightedIndex(Math.max(selectedIndex - 1, 0));
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    optionIndex: number,
    optionValue: string,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.min(current + 1, normalizedOptions.length - 1));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setHighlightedIndex(normalizedOptions.length - 1);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      commitValue(optionValue);
      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    setHighlightedIndex(optionIndex);
  };

  return (
    <div ref={rootRef} className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-white/92">
        {label}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "group flex h-[56px] w-full items-center justify-between gap-3 rounded-[22px]",
          "border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(6,10,20,0.92))]",
          "px-4 text-left text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06),0_18px_45px_rgba(0,0,0,0.35)]",
          "backdrop-blur-xl transition duration-300 hover:border-cyan-300/55 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.1),0_18px_55px_rgba(0,0,0,0.45)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/30",
          open && "border-cyan-300/70 shadow-[0_0_0_1px_rgba(34,211,238,0.12),0_24px_60px_rgba(0,0,0,0.5)]",
        )}
      >
        <span className="min-w-0 truncate text-[15px] font-semibold text-white">
          {selectedOption?.label ?? value}
        </span>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-white/10 bg-white/5 text-cyan-200/90 transition duration-300 group-hover:border-cyan-300/30 group-hover:bg-cyan-400/10">
          <ChevronDown
            className={cn("h-4 w-4 transition duration-300", open && "rotate-180")}
          />
        </span>
      </button>

      <div
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows,opacity,margin] duration-200 ease-out",
          open ? "mt-3 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="min-h-0">
          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className={cn(
              "custom-scrollbar max-h-[264px] space-y-1 overflow-y-auto rounded-[24px] border border-cyan-400/20",
              "bg-[linear-gradient(180deg,rgba(7,11,23,0.98),rgba(4,8,18,0.98))] p-2.5",
              "shadow-[0_26px_70px_rgba(0,0,0,0.42)] backdrop-blur-2xl",
              menuClassName,
            )}
          >
            {normalizedOptions.map((option, optionIndex) => {
              const active = option.value === value;
              const highlighted = optionIndex === highlightedIndex;

              return (
                <button
                  key={`${label}-${option.value}`}
                  ref={(element) => {
                    optionRefs.current[optionIndex] = element;
                  }}
                  type="button"
                  role="option"
                  aria-selected={active}
                  tabIndex={open ? 0 : -1}
                  onMouseEnter={() => setHighlightedIndex(optionIndex)}
                  onFocus={() => setHighlightedIndex(optionIndex)}
                  onClick={() => commitValue(option.value)}
                  onKeyDown={(event) =>
                    handleOptionKeyDown(event, optionIndex, option.value)
                  }
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-[18px] px-3.5 py-3 text-left text-sm transition duration-200",
                    active
                      ? "border border-cyan-300/25 bg-cyan-400/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "border border-transparent text-white/78",
                    highlighted && !active && "border-white/10 bg-white/6 text-white",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/25",
                  )}
                >
                  <span className="truncate font-medium">{option.label}</span>
                  <span
                    className={cn(
                      "h-2.5 w-2.5 shrink-0 rounded-full border transition duration-200",
                      active
                        ? "border-cyan-200 bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                        : highlighted
                          ? "border-cyan-300/40 bg-cyan-300/30"
                          : "border-white/20 bg-transparent",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
