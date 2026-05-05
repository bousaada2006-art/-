/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone } from "../types";

export interface ApiNinjasPhone {
  brand: string;
  name: string;
  body: string;
  display: string;
  platform: string;
  memory: string;
  camera: string;
  battery: string;
  features: string;
  misc: string;
}

export async function searchPhones(name: string): Promise<ApiNinjasPhone[]> {
  try {
    const response = await fetch(`/api/cellphones?name=${encodeURIComponent(name)}`);
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Error searching phones:", error);
    return [];
  }
}

export function mapToPhone(ninja: ApiNinjasPhone): Phone {
  // Extract RAM/Storage from memory string if possible
  const ramMatch = ninja.memory.match(/(\d+GB)\s+RAM/);
  const storageMatch = ninja.memory.match(/(\d+GB|\d+TB)\s+storage/);

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: ninja.name,
    brand: ninja.brand,
    ram: ramMatch ? ramMatch[1] : ninja.memory.split(',')[0] || "N/A",
    storage: storageMatch ? storageMatch[1] : ninja.memory.split(',')[1] || "N/A",
    battery: ninja.battery.split(',')[0] || "N/A",
    cpu: ninja.platform.split(';')[0] || "N/A",
    screen: ninja.display.split(',')[0] || "N/A",
    description: `Features: ${ninja.features}`,
  };
}
