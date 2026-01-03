import { Link } from 'react-router-dom';

const Navbar = () => {
	const content = (
		<div>
			<li>
				<Link to='/one'>One</Link>
			</li>
			<li>
				<Link to='/two'>Two</Link>
			</li>
			<li>
				<Link to='/three'>Three</Link>
			</li>
		</div>
	);
	return content;
};

export default Navbar;
