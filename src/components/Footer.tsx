import { AUTHOR_EMAIL, AUTHOR_NAME } from '../lib/constants';

export default function Footer() {
	return (
		<footer className='border-top w-100 p-4 mt-auto d-flex justify-content-center column-gap-2'>
			<span>Kapcsolat a készítővel:</span>
			<a
				href={`mailto:${AUTHOR_EMAIL}`}
				target='_blank'
				rel='noopener noreferrer'
				className='text-white text-decoration-underline'
			>
				{AUTHOR_NAME}
			</a>
		</footer>
	);
}
