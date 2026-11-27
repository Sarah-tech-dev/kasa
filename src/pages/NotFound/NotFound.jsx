import { Link } from "react-router";
import styles from "./NotFound.module.css";

const NotFound = () => {
	return (
		<main className={styles.mainContainer}>
			<h2 className={styles.title}>404</h2>
			<p className={styles.paragraph}>
				Oups! La page que vous demandez n'existe pas.
			</p>
			<Link to="/" className={styles.link}>
				Retourner sur la page d'accueil
			</Link>
		</main>
	);
};

export default NotFound;
