"use client";

import { ChevronDown, Search, X } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { useThemeMode } from "@/components/ui/use-theme-mode";

interface FilterSelectOption {
  value: string;
  label: string;
}

interface FilterSelectSection {
  title: string;
  options: Array<string | FilterSelectOption>;
}

interface FilterSelectProps {
  label: string;
  value?: string;
  values?: string[];
  options?: Array<string | FilterSelectOption>;
  sections?: FilterSelectSection[];
  onChange?: (value: string) => void;
  onValuesChange?: (values: string[]) => void;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  menuClassName?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  multiple?: boolean;
  allOptionValue?: string;
}

function normalizeOptions(options: Array<string | FilterSelectOption>): FilterSelectOption[] {
  return options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
}

export function FilterSelect({
  label,
  value = "",
  values,
  options = [],
  sections,
  onChange,
  onValuesChange,
  onOpenChange,
  className,
  menuClassName,
  searchable = false,
  searchPlaceholder,
  multiple = false,
  allOptionValue,
}: FilterSelectProps) {
  const themeMode = useThemeMode();
  const isLight = themeMode === "light";
  const id = useId();
  const listboxId = `${id}-listbox`;
  const searchInputId = `${id}-search`;
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [query, setQuery] = useState("");

  const normalizedSections = useMemo(() => {
    if (!sections || sections.length === 0) return [];

    return sections.map((section) => ({
      title: section.title,
      options: normalizeOptions(section.options),
    }));
  }, [sections]);

  const normalizedOptions = useMemo(() => {
    if (normalizedSections.length > 0) {
      return normalizedSections.flatMap((section) => section.options);
    }

    return normalizeOptions(options);
  }, [normalizedSections, options]);
  const selectedValues = useMemo(() => {
    if (multiple) return values ?? [];
    return value ? [value] : [];
  }, [multiple, value, values]);
  const selectedSet = useMemo(() => new Set(selectedValues), [selectedValues]);

  const selectedIndex = Math.max(
    normalizedOptions.findIndex((option) => option.value === value),
    0,
  );
  const selectedOption = normalizedOptions[selectedIndex] ?? normalizedOptions[0];

  const filteredOptions = useMemo(() => {
    if (!searchable) return normalizedOptions;

    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return normalizedOptions;

    return normalizedOptions.filter((option) => {
      const haystack = `${option.label} ${option.value}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedOptions, query, searchable]);

  const filteredSections = useMemo(() => {
    if (normalizedSections.length === 0) return [];

    const filteredValueSet = new Set(filteredOptions.map((option) => option.value));
    const getOptionRank = (option: FilterSelectOption) => {
      if (selectedSet.has(option.value)) return 0;
      return 1;
    };

    return normalizedSections
      .map((section) => ({
        title: section.title,
        options: section.options
          .filter((option) => filteredValueSet.has(option.value))
          .sort((a, b) => {
            const rankDiff = getOptionRank(a) - getOptionRank(b);
            if (rankDiff !== 0) return rankDiff;
            return a.label.localeCompare(b.label, undefined, { sensitivity: "base" });
          }),
      }))
      .filter((section) => section.options.length > 0);
  }, [filteredOptions, normalizedSections, selectedSet]);

  const sectionRenderData = useMemo(() => {
    let startIndex = 0;

    return filteredSections.map((section) => {
      const currentStartIndex = startIndex;
      startIndex += section.options.length;

      return {
        ...section,
        startIndex: currentStartIndex,
      };
    });
  }, [filteredSections]);

  const selectedFilteredIndex = Math.max(
    filteredOptions.findIndex((option) => option.value === value),
    0,
  );

  const renderedOptionCount = filteredOptions.length + (normalizedSections.length > 0 && allOptionValue ? 1 : 0);
  const maxHighlightedIndex = Math.max(renderedOptionCount - 1, 0);

  const selectedLabels = useMemo(
    () => selectedValues
      .map((selectedValue) => normalizedOptions.find((option) => option.value === selectedValue)?.label ?? selectedValue)
      .filter(Boolean),
    [normalizedOptions, selectedValues],
  );

  const triggerLabel = useMemo(() => {
    if (!multiple) {
      return selectedOption?.label ?? value;
    }

    const allOption = normalizedOptions.find((option) => option.value === allOptionValue);
    return allOption?.label ?? allOptionValue ?? "All";
  }, [allOptionValue, multiple, normalizedOptions, selectedOption, value]);

  useEffect(() => {
    setHighlightedIndex(selectedFilteredIndex);
  }, [selectedFilteredIndex]);

  useEffect(() => {
    onOpenChange?.(open);
  }, [onOpenChange, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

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

    if (searchable) {
      inputRef.current?.focus();
      return;
    }

    const target = optionRefs.current[highlightedIndex] ?? optionRefs.current[selectedFilteredIndex];
    target?.focus();
  }, [highlightedIndex, open, searchable, selectedFilteredIndex]);

  const commitSingleValue = (nextValue: string) => {
    onChange?.(nextValue);
    setOpen(false);
  };

  const toggleMultiValue = (nextValue: string) => {
    if (!onValuesChange) return;

    if (allOptionValue && nextValue === allOptionValue) {
      onValuesChange([]);
      setQuery("");
      setHighlightedIndex(0);
      return;
    }

    const nextSet = new Set(selectedValues);

    if (nextSet.has(nextValue)) {
      nextSet.delete(nextValue);
    } else {
      nextSet.add(nextValue);
    }

    const nextValues = Array.from(nextSet).filter((currentValue) => currentValue !== allOptionValue);
    onValuesChange(nextValues);
    setQuery("");
    setHighlightedIndex(0);
  };

  const commitValue = (nextValue: string) => {
    if (multiple) {
      toggleMultiValue(nextValue);
      return;
    }

    commitSingleValue(nextValue);
  };

  const clearMultiSelection = () => {
    if (!multiple) return;
    onValuesChange?.([]);
  };

  const removeMultiValue = (valueToRemove: string) => {
    if (!multiple || !onValuesChange) return;
    onValuesChange(selectedValues.filter((currentValue) => currentValue !== valueToRemove));
    setQuery("");
    setHighlightedIndex(0);
  };

  const openMenu = () => {
    setHighlightedIndex(selectedFilteredIndex);
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (["Enter", " ", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      openMenu();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu();
      setHighlightedIndex(Math.max(selectedFilteredIndex - 1, 0));
    }
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.min(current + 1, maxHighlightedIndex));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      if (filteredOptions[highlightedIndex]) {
        event.preventDefault();
        commitValue(filteredOptions[highlightedIndex].value);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    optionIndex: number,
    optionValue: string,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((current) => Math.min(current + 1, maxHighlightedIndex));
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
      setHighlightedIndex(maxHighlightedIndex);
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
    <div ref={rootRef} className={cn("relative z-[320] flex flex-col gap-2 overflow-visible", open && "z-[520]", isLight && "filter-select-theme-light", className)}>
      <label htmlFor={id} className="filter-select-label text-sm font-semibold text-white/92">
        {label}
      </label>

      <div
        id={id}
        role="button"
        tabIndex={0}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "filter-select-trigger group flex h-14 min-h-[56px] w-full items-center justify-between gap-3 rounded-lg",
          "border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(6,10,20,0.92))]",
          "px-4 py-3 text-left text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06),0_18px_45px_rgba(0,0,0,0.35)]",
          "backdrop-blur-xl transition duration-300 hover:border-cyan-300/55 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.1),0_18px_55px_rgba(0,0,0,0.45)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/30",
          open && "border-cyan-300/70 shadow-[0_0_0_1px_rgba(34,211,238,0.12),0_24px_60px_rgba(0,0,0,0.5)]",
        )}
      >
        <div className="min-w-0 flex-1">
          {multiple && selectedLabels.length > 0 ? (
            <div className="flex h-full items-center gap-2 overflow-x-auto overflow-y-hidden whitespace-nowrap pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {selectedLabels.map((selectedLabel, index) => {
                const selectedValue = selectedValues[index];

                return (
                  <button
                    key={`${label}-selected-${selectedValue}`}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      removeMultiValue(selectedValue);
                    }}
                    className="filter-select-chip inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-cyan-300/35 bg-cyan-400/10 px-2.5 py-1 text-[12px] font-semibold text-cyan-50 transition duration-200 hover:border-cyan-200/60 hover:bg-cyan-400/18"
                    aria-label={`Remove ${selectedLabel}`}
                  >
                    <span className="max-w-[180px] truncate">{selectedLabel}</span>
                    <X className="h-3.5 w-3.5 shrink-0" />
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="filter-select-trigger-label block min-w-0 truncate text-[15px] font-semibold text-white">
              {triggerLabel}
            </span>
          )}
        </div>

        <span className="filter-select-trigger-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-white/5 text-cyan-200/90 transition duration-300 group-hover:bg-cyan-400/10">
          <ChevronDown className={cn("h-4 w-4 transition duration-300", open && "rotate-180")} />
        </span>
      </div>

      {open ? (
        <div
          className={cn(
            "absolute left-0 top-[calc(100%+8px)] z-[560] w-full origin-top transition duration-200 ease-out",
            "translate-y-0 scale-100 opacity-100",
          )}
          aria-hidden={!open}
        >
          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            aria-multiselectable={multiple || undefined}
            className={cn(
              "filter-select-menu overflow-hidden rounded-lg border border-cyan-400/35",
              "bg-[linear-gradient(180deg,rgba(9,18,36,0.98),rgba(6,12,24,0.98))] p-2",
              "shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl",
              menuClassName,
            )}
          >
          {searchable ? (
            <div className="filter-select-search-wrap mb-2">
              <div className="filter-select-search group flex items-center gap-3 rounded-lg border border-cyan-400/30 bg-[linear-gradient(180deg,rgba(6,18,36,0.98),rgba(4,11,23,0.98))] px-3 py-3 transition duration-300 focus-within:border-cyan-300/55">
                <Search className="h-4 w-4 shrink-0 text-white/35 transition duration-300 group-focus-within:text-cyan-300" />
                <input
                  id={searchInputId}
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded={open}
                  aria-controls={listboxId}
                  aria-autocomplete="list"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setHighlightedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder={searchPlaceholder ?? "Type to search subcategories"}
                  className="filter-select-search-input h-full w-full bg-transparent text-sm font-medium text-white outline-none placeholder:text-white/35"
                />
                {multiple && selectedValues.length > 0 ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      clearMultiSelection();
                    }}
                    className="filter-select-clear inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 text-[11px] font-semibold text-white/70 transition duration-200 hover:border-cyan-300/35 hover:text-cyan-200"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="custom-scrollbar max-h-[320px] overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="filter-select-empty rounded-lg border border-dashed border-white/10 px-3 py-4 text-sm text-white/55">
                No matching subcategories found.
              </div>
            ) : normalizedSections.length > 0 ? (
              <div className="flex flex-col gap-3">
                {allOptionValue ? (() => {
                  const allActive = selectedValues.length === 0;
                  const allHighlighted = highlightedIndex === 0;

                  return (
                    <button
                      key={`${label}-${allOptionValue}`}
                      ref={(element) => {
                        optionRefs.current[0] = element;
                      }}
                      type="button"
                      role="option"
                      aria-selected={allActive}
                      tabIndex={open ? 0 : -1}
                      onMouseEnter={() => setHighlightedIndex(0)}
                      onFocus={() => setHighlightedIndex(0)}
                      onClick={() => commitValue(allOptionValue)}
                      onKeyDown={(event) => handleOptionKeyDown(event, 0, allOptionValue)}
                      className={cn(
                        "filter-select-option flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition duration-200",
                        allActive
                          ? "border border-cyan-300/55 bg-cyan-400/18 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06)]"
                          : "border border-transparent text-white/88 hover:bg-white/[0.05] hover:text-white",
                        allHighlighted && !allActive && "bg-white/[0.05] text-white",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/25",
                      )}
                    >
                      <span className="truncate">{triggerLabel}</span>
                      <span
                        className={cn(
                          "filter-select-option-indicator flex h-4 w-4 shrink-0 items-center justify-center rounded-lg border transition duration-200",
                          allActive
                            ? "border-cyan-200 bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                            : allHighlighted
                              ? "border-cyan-300/40 bg-cyan-300/30"
                              : "border-white/20 bg-transparent",
                        )}
                      >
                        {allActive ? <span className="h-1.5 w-1.5 rounded-full bg-slate-950" /> : null}
                      </span>
                    </button>
                  );
                })() : null}

                <div className={cn("filter-select-sections grid gap-3", sectionRenderData.length > 1 ? "md:grid-cols-2" : "grid-cols-1")}>
                  {sectionRenderData.map((section, sectionIndex) => (
                    <div
                      key={`${label}-section-${section.title}`}
                      className={cn(
                        "filter-select-section rounded-lg border border-white/8 bg-white/[0.02]",
                        sectionRenderData.length > 1 && sectionIndex === 1 && "md:border-l md:border-white/10",
                      )}
                    >
                      <div className="filter-select-section-header flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200/85">
                        <span>{section.title}</span>
                        {multiple ? (
                          <span className="text-[10px] font-semibold tracking-[0.12em] text-white/45 normal-case">
                            Selected first
                          </span>
                        ) : null}
                      </div>

                      <div className="custom-scrollbar max-h-[232px] overflow-y-auto p-1">
                        <div className="flex flex-col gap-0.5">
                          {section.options.map((option, localIndex) => {
                            const optionIndex = section.startIndex + localIndex + (allOptionValue ? 1 : 0);
                            const active = multiple
                              ? selectedSet.has(option.value)
                              : option.value === value;
                            const highlighted = optionIndex === highlightedIndex;

                            return (
                              <button
                                key={`${label}-${section.title}-${option.value}`}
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
                                onKeyDown={(event) => handleOptionKeyDown(event, optionIndex, option.value)}
                                className={cn(
                                  "filter-select-option flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition duration-200",
                                  active
                                    ? "border border-cyan-300/55 bg-cyan-400/18 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06)]"
                                    : "border border-transparent text-white/88 hover:bg-white/[0.05] hover:text-white",
                                  highlighted && !active && "bg-white/[0.05] text-white",
                                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/25",
                                )}
                              >
                                <span className="truncate">{option.label}</span>
                                <span
                                  className={cn(
                                    "filter-select-option-indicator flex h-4 w-4 shrink-0 items-center justify-center rounded-lg border transition duration-200",
                                    active
                                      ? "border-cyan-200 bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                                      : highlighted
                                        ? "border-cyan-300/40 bg-cyan-300/30"
                                        : "border-white/20 bg-transparent",
                                  )}
                                >
                                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-slate-950" /> : null}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-0.5">
                {filteredOptions.map((option, optionIndex) => {
                  const active = multiple
                    ? option.value === allOptionValue
                      ? selectedValues.length === 0
                      : selectedSet.has(option.value)
                    : option.value === value;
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
                      onKeyDown={(event) => handleOptionKeyDown(event, optionIndex, option.value)}
                      className={cn(
                        "filter-select-option flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition duration-200",
                        active
                          ? "border border-cyan-300/55 bg-cyan-400/18 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06)]"
                          : "border border-transparent text-white/88 hover:bg-white/[0.05] hover:text-white",
                        highlighted && !active && "bg-white/[0.05] text-white",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/25",
                      )}
                    >
                      <span className="truncate">{option.label}</span>
                      <span
                        className={cn(
                          "filter-select-option-indicator flex h-4 w-4 shrink-0 items-center justify-center rounded-lg border transition duration-200",
                          active
                            ? "border-cyan-200 bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.6)]"
                            : highlighted
                              ? "border-cyan-300/40 bg-cyan-300/30"
                              : "border-white/20 bg-transparent",
                        )}
                      >
                        {active ? <span className="h-1.5 w-1.5 rounded-full bg-slate-950" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
