import { API_URL, sensitivityEmojis } from './constants';
import type { Address, Sensitivity } from './types';

export const sortAddresses = (addresses: Address[]): Address[] => {
	return addresses.sort((a, b) => {
		if (a.hasTreats === b.hasTreats) {
			return a.name.localeCompare(b.name);
		}
		return a.hasTreats ? -1 : 1;
	});
};

export const formatSensitivity = (sensitivity: Sensitivity): string => {
	return (
		sensitivity.charAt(0).toUpperCase() +
		sensitivity.slice(1) +
		' ' +
		sensitivityEmojis[sensitivity as Exclude<Sensitivity, 'semmilyen'>]
	);
};

export const fetchAddresses = async (
	signal: AbortSignal
): Promise<Address[]> => {
	const response = await fetch(API_URL, { signal });
	if (!response.ok) {
		throw new Error('Failed to fetch addresses');
	}
	const data = await response.json();

	return sortAddresses(data as Address[]);
};

export const updateAddressTreats = async (id: Address['id']): Promise<void> => {
	const response = await fetch(`${API_URL}/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ hasTreats: false }),
	});
	if (!response.ok) {
		throw new Error('Failed to update address treats');
	}
};
