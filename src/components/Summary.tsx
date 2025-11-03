import type { PropsWithChildren } from 'react';
import { useAddress } from '../lib/hooks';

export default function Summary() {
	const { summary } = useAddress();

	return (
		<section className='text-center'>
			<h2 className='mb-2'>Összegzés</h2>
			<SummaryTextData label='Még van édesség'>
				{summary.withTreats} / {summary.total} db
			</SummaryTextData>
			<SummaryTextData label='Figyel érzékenységekre'>
				{summary.withSensitivity} / {summary.withTreats} db
			</SummaryTextData>
		</section>
	);
}

function SummaryTextData({
	label,
	children,
}: PropsWithChildren & { label: string }) {
	return (
		<p className='fs-5 lead'>
			{label}: <span className='highlight'>{children}</span>
		</p>
	);
}
