import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getPageTitle = (title: string, releaseDate: string) => {
  return `${title} (${new Date(releaseDate).getFullYear()})`;
};
