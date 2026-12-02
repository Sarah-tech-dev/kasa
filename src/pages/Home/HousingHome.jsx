import { Link } from "react-router";
import styles from "./HousingHome.module.css";

// todo
const HousingHome = ({ id, title, cover }) => {
	return (
		<Link to={id}>
			<li className={styles.housingItem}>
				<img src={cover} alt={title} className={styles.housingPicture} />
				<p className={styles.housingTitle}>{title}</p>
			</li>
		</Link>
	);
};

export default HousingHome;
