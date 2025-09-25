import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// cn for ui navbar
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
