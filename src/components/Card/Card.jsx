import { Link } from "react-router";
import styles from "./Card.module.css";

const Card = ({ id, title, cover }) => {
	return (
		<div className={styles.card}>
			<Link to={`/housing/${id}/details`} className={styles.cardLink}>
				<img src={cover} alt="" className={styles.cardPicture} />
				<h2 className={styles.cardTitle}>{title}</h2>
			</Link>
		</div>
	);
};

export default Card;
