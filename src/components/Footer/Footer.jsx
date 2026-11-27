import logo from "../../assets/logo-white.png";
import styles from "./Footer.module.css";

const Footer = () => {
	return (
		<footer>
			<img src={logo} alt="Kasa" className={styles.logo} />
			<p className={styles.paragraph}>© 2020 Kasa. All rights reserved</p>
		</footer>
	);
};

export default Footer;
