import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Product label shown to customers and staff: "SHB16 - Reign Tote Handbag". */
export function productDisplayName(name: string, code?: string | null) {
  const c = code?.trim();
  return c ? `${c} - ${name}` : name;
}
