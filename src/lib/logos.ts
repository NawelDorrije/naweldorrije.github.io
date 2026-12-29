import { tech, type TechId } from '../content/tech';

/** Drop technologies that would repeat an identical logo (e.g. Docker and Docker Compose). */
export function uniqueLogos(ids: TechId[]): TechId[] {
  const seen = new Set<string>();
  return ids.filter((id) => {
    const icon = tech[id].icon;
    const key = icon.kind === 'brand' ? icon.slug : `g:${icon.name}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
