import { Link } from "react-router";
import logo from "../../assets/logo.png";
import styles from "./Header.module.css";

const Header = () => {
	return (
		<header>
			<div>
				<img src={logo} alt="Kasa" className={styles.logo} />
			</div>
			<nav>
				<Link to="/">Accueil</Link>
				<Link to="/about">A propos</Link>
			</nav>
		</header>
	);
};

export default Header;
