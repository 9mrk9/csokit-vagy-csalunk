export type Sensitivity =
	| 'laktóz'
	| 'glutén'
	| 'dió'
	| 'mogyoró'
	| 'vegetáriánus'
	| 'semmilyen';

export type Address = {
	id: number;
	name: string;
	address: string;
	sensitivity: Sensitivity;
	hasTreats: boolean;
};

export type Summary = {
	total: number;
	withTreats: number;
	withSensitivity: number;
};
