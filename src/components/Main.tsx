import AddressList from './AddressList';
import { AddressProvider } from './providers';
import Summary from './Summary';

export default function Main() {
	return (
		<AddressProvider>
			<main className='flex-grow-1 w-100 d-flex flex-column align-items-center p-4 gap-5'>
				<Summary />
				<AddressList />
			</main>
		</AddressProvider>
	);
}
