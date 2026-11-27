import { NavLink } from "react-router";
import logo from "../../assets/logo.png";
import styles from "./Header.module.css";

const Header = () => {
	return (
		<header>
			<img src={logo} alt="Kasa" className={styles.logo} />
			<nav>
				<NavLink to="/">Accueil</NavLink>
				<NavLink to="/about">A propos</NavLink>
			</nav>
		</header>
	);
};

export default Header;
