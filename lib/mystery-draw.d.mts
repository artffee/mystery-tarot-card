export function drawMysteryCards<T extends { deck: string; code: string }>(pool: T[], count: number, mixed: boolean, random?: () => number): T[];
