import { Link } from "react-router";
import styles from "./HousingHome.module.css";

const HousingHome = ({ id, title, cover }) => {
	return (
		<li className={styles.housingItem}>
			<Link to={`/housing/${id}/details`} className={styles.housingLink}>
				<img src={cover} alt="" className={styles.housingPicture} />
				<h2 className={styles.housingTitle}>{title}</h2>
			</Link>
		</li>
	);
};

export default HousingHome;
