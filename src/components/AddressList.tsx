import { useAddress } from '../lib/hooks';
import AddressCard from './AddressCard';

export default function AddressList() {
	const { addresses } = useAddress();

	return (
		<section className='container align-items-center justify-content-center gap-5 d-flex flex-column flex-md-row flex-wrap'>
			{addresses.map((address) => (
				<AddressCard
					key={address.id}
					address={address}
				/>
			))}
		</section>
	);
}
