import { Link } from "react-router";
import styles from "./HousingHome.module.css";

const HousingHome = ({ id, title, cover }) => {
	return (
		<li className={styles.housingItem}>
			<Link to={`/housing/${id}/details`} className={styles.housingLink}>
				<img src={cover} alt={title} className={styles.housingPicture} />
				<p className={styles.housingTitle}>{title}</p>
			</Link>
		</li>
	);
};

export default HousingHome;
