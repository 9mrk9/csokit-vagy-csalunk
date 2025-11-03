import { createContext } from 'react';
import type { Address, Summary } from './types';

export type AddressContextType = {
	addresses: Address[];
	summary: Summary;
	setNoTreats: (id: Address['id']) => Promise<void>;
};
export const AddressContext = createContext<AddressContextType | null>(null);
