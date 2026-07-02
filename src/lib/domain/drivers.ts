import { drivers2026 } from "@/data/drivers";
import type { Driver } from "@/types";

export const drivers: Driver[] = drivers2026;

export function findDriverById(id: string): Driver | undefined {
  return drivers.find((d) => d.id === id);
}

export function findDriverByNum(num: number): Driver | undefined {
  return drivers.find((d) => d.num === num);
}
