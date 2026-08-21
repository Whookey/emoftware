type ClassValue = string | false | null | undefined;

/** Koşullu sınıf isimlerini birleştirir. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
