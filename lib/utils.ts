import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function getRandomMicrocopy(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}
