/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Phone {
  id: string;
  name: string;
  brand: string;
  ram: string;
  storage: string;
  battery: string;
  cpu: string;
  screen: string;
  description?: string;
  imageUrl?: string;
  releaseDate?: string;
}

export type SortField = 'name' | 'brand' | 'ram' | 'storage' | 'battery';
