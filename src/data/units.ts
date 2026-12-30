import { curriculum } from '@/data/curriculum';
import type { Unit } from '@/types/learning';

export const units: Unit[] = curriculum.map(({ id, title, description }, index) => ({
  id,
  order: index + 1,
  title,
  description,
}));
