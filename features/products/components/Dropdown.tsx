"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type DropdownOption = {
    label: string;
    value: string;
};

type DropdownProps = {
    value: string;
    options: DropdownOption[];
    onChange: (value: string) => void;
    ariaLabel: string;
    className?: string;
};

const Dropdown = ({
    value,
    options,
    onChange,
    ariaLabel,
    className = "",
}: DropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const selectedOption = options.find((option) => option.value === value);

    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div ref={dropdownRef} className={`relative ${className}`}>
            <button
                type="button"
                aria-label={ariaLabel}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                className="flex w-full items-center justify-between gap-5 rounded-xl border border-border-primary bg-white px-3.5 py-2.5 text-sm font-semibold text-text-primary shadow-sm transition-all duration-200 hover:border-[#A8A8AE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3858F6]"
            >
                <span className="truncate">{selectedOption?.label ?? value}</span>
                <ChevronDown
                    size={16}
                    className={`shrink-0 text-text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div
                    role="listbox"
                    aria-label={ariaLabel}
                    className="absolute right-0 top-full z-30 mt-2 w-max min-w-full max-w-[min(280px,calc(100vw-3rem))] overflow-hidden rounded-xl border border-border-primary bg-white p-1.5 shadow-xl shadow-black/[0.08]"
                >
                    {options.map((option) => {
                        const isSelected = option.value === value;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                    onChange(option.value);
                                    setIsOpen(false);
                                }}
                                className={`flex w-full items-center justify-between gap-5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${isSelected ? "bg-[#3858F6]/[0.08] font-semibold text-[#3858F6]" : "text-text-primary hover:bg-background-secondary"}`}
                            >
                                <span>{option.label}</span>
                                {isSelected && <Check size={15} strokeWidth={2.5} />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Dropdown;
