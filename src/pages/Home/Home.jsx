import { useEffect, useState } from "react";
import image from "../../assets/home-image.png";
import styles from "./Home.module.css";
import HousingHome from "./HousingHome";

const Home = () => {
	const [housingList, setHousingList] = useState([]);
	useEffect(() => {
		fetch("http://localhost:8080/api/properties")
			.then((response) => response.json())
			.then((data) => setHousingList(data));
	}, []);

	return (
		<main className={styles.mainContainer}>
			<div className={styles.banner}>
				<img
					src={image}
					alt="Paysage de la mer et des rochers"
					className={styles.homeImage}
				/>
				<h1 className={styles.homeTitle}>Chez vous, partout et ailleurs</h1>
			</div>
			<ul className={styles.housingContainer}>
				{housingList.map((housing) => (
					<HousingHome
						key={housing.id}
						id={housing.id}
						title={housing.title}
						cover={housing.cover}
					></HousingHome>
				))}
			</ul>
		</main>
	);
};

export default Home;
