import type { Sensitivity } from './types';

export const AUTHOR_NAME = 'Derkovics Márk' as const;
export const AUTHOR_EMAIL = 'derko.jr@gmail.com' as const;

export const API_URL = 'https://retoolapi.dev/xPVVbZ/addresses' as const;

export const sensitivityEmojis: Record<
	Exclude<Sensitivity, 'semmilyen'>,
	string
> = {
	glutén: '🌾',
	laktóz: '🥛',
	dió: '🌰',
	mogyoró: '🥜',
	vegetáriánus: '🌱',
};
