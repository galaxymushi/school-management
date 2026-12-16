"use client";

import { useId } from "react";

export function ChipGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  formatOption,
  disabled = false,
}: {
  legend: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
  formatOption?: (value: T) => string;
  disabled?: boolean;
}) {
  const name = useId();

  return (
    <fieldset disabled={disabled}>
      <legend className="text-sm font-semibold text-slate-700">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${String(option)}`;
          return (
            <label key={id} htmlFor={id} className="cursor-pointer">
              <input
                id={id}
                type="radio"
                name={name}
                value={String(option)}
                checked={value === option}
                onChange={() => onChange(option)}
                className="peer sr-only"
              />
              <span className="inline-flex rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition-all duration-200 peer-checked:border-blue-500/70 peer-checked:bg-gradient-to-r peer-checked:from-blue-600 peer-checked:to-cyan-500 peer-checked:text-white peer-checked:shadow-lg peer-checked:shadow-blue-500/25 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-600 peer-focus-visible:ring-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 hover:border-blue-400 hover:text-blue-700">
                {formatOption ? formatOption(option) : String(option)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
