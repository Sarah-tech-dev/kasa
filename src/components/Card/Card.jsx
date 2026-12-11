import { Link } from "react-router";
import styles from "./Card.module.css";

const Card = ({ id, title, cover }) => {
	const isIdValid = typeof id === "string" && id.trim().length > 0;
	const isTitleValid = typeof title === "string" && title.trim().length > 0;
	const isCoverValid = typeof cover === "string" && cover.trim().length > 0;

	if (!isIdValid || !isTitleValid || !isCoverValid) {
		return <h2>Impossible de charger l'élément.</h2>;
	}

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
