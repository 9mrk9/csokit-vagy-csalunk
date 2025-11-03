import { useEffect, useState, type PropsWithChildren } from 'react';
import type { Address, Summary } from '../lib/types';
import { AddressContext } from '../lib/contexts';
import {
	fetchAddresses,
	sortAddresses,
	updateAddressTreats,
} from '../lib/utils';
import Loading from './Loading';

export const AddressProvider = ({ children }: PropsWithChildren) => {
	const [addresses, setAddresses] = useState<Address[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const summary: Summary = {
		total: addresses.length,
		withTreats: addresses.filter((addr) => addr.hasTreats).length,
		withSensitivity: addresses.filter(
			(addr) => addr.sensitivity !== 'semmilyen' && addr.hasTreats
		).length,
	};

	useEffect(() => {
		const controller = new AbortController();

		const fetchData = async () => {
			try {
				const data = await fetchAddresses(controller.signal);
				setAddresses(data);
			} catch (error) {
				if ((error as Error).name != 'AbortError') {
					alert('Hiba a címek betöltése során');
				}
			} finally {
				await new Promise((resolve) => setTimeout(resolve, 500)); // Hogy látszódjon a betöltés felirat
				setIsLoading(false);
			}
		};

		fetchData();
		return () => {
			controller.abort();
		};
	}, []);

	const setNoTreats = async (id: Address['id']) => {
		try {
			await updateAddressTreats(id);
			setAddresses((prev) =>
				sortAddresses(
					prev.map((address) =>
						address.id === id ? { ...address, hasTreats: false } : address
					)
				)
			);
		} catch {
			alert('Hiba a cím frissítése során');
		}
	};

	if (isLoading) {
		return <Loading />;
	}

	return (
		<AddressContext.Provider value={{ addresses, summary, setNoTreats }}>
			{children}
		</AddressContext.Provider>
	);
};
