import logo from "../../assets/logo2.png";
import styles from "./Footer.module.css";

const Footer = () => {
	return (
		<footer>
			<div>
				<img src={logo} alt="Kasa" className={styles.logo} />
			</div>
			<p>© 2020 Kasa. All rights reserved</p>
		</footer>
	);
};

export default Footer;
