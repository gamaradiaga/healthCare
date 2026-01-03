import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import One from './pages/One';
import Two from './pages/Two';
import Three from './pages/Three';

const App = () => {
	return (
		<Router>
			<Header />
			<Routes>
				<Route path='/one' element={<One />} />
				<Route path='/two' element={<Two />} />
				<Route path='/three' element={<Three />} />
			</Routes>
			<Footer />
		</Router>
	);
};

export default App;
