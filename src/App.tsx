import Footer from './components/Footer';
import Header from './components/Header';
import Main from './components/Main';

export default function App() {
	return (
		<section className='d-flex mx-auto flex-column align-items-center min-vh-100'>
			<Header />
			<Main />
			<Footer />
		</section>
	);
}
