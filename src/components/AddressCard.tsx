import type { Address } from '../lib/types';
import { useAddress } from '../lib/hooks';
import clsx from 'clsx';
import { formatSensitivity } from '../lib/utils';

type AddressProps = {
	address: Address;
};
export default function AddressCard({ address }: AddressProps) {
	return (
		<div
			key={address.id}
			className={clsx('card shadow', {
				'text-muted': !address.hasTreats,
			})}
			style={{ height: '15rem', width: '20rem' }}
		>
			<div className='card-body h-100 justify-content-between d-flex flex-column'>
				<div>
					<h5 className='card-title'>{address.name}</h5>
					<h6
						className='card-subtitle'
						style={{ opacity: '75%' }}
					>
						{address.address}
					</h6>
				</div>
				<SensitivityBlock
					sensitivity={address.sensitivity}
					hasTreats={address.hasTreats}
				/>
				<div className='card-text text-center'>
					<NoTreatsBlock address={address} />
				</div>
			</div>
		</div>
	);
}

function SensitivityBlock({
	sensitivity,
	hasTreats,
}: {
	sensitivity: Address['sensitivity'];
	hasTreats: Address['hasTreats'];
}) {
	if (sensitivity === 'semmilyen' || !hasTreats) {
		return null;
	}

	return (
		<div className='card-text text-center d-flex justify-content-center align-items-center flex-column gap-2'>
			<span>Érzékenység, amire tud figyelni:</span>
			<span className='badge mx-1 d-block w-75 font-monospace highlight-bg fs-6 lead'>
				{formatSensitivity(sensitivity)}
			</span>
		</div>
	);
}

function NoTreatsBlock({ address }: { address: Address }) {
	const { setNoTreats } = useAddress();

	if (!address.hasTreats) {
		return <span className='fw-bold'>Sajnos itt már nincs édesség</span>;
	}

	const handleClick = async () => {
		if (
			confirm(`Biztosan jelzed, hogy nincs édesség ${address.name} címénél?`)
		) {
			await setNoTreats(address.id);
		}
	};

	return (
		<button
			className='card-link mt-2 border-0 bg-transparent text-decoration-underline'
			style={{ opacity: '80%' }}
			onClick={handleClick}
		>
			Jelzem, hogy nincs édesség
		</button>
	);
}
