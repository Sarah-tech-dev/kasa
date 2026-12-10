import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import activeStar from "../../assets/star-active.svg";
import inactiveStar from "../../assets/star-inactive.svg";
import Collapse from "../../components/Collapse/Collapse";
import Slideshow from "../../components/Slideshow/Slideshow";
import styles from "./Housing.module.css";

const Housing = () => {
	const { id } = useParams();
	const [housing, setHousing] = useState(null);
	const [errorMessage, setErrorMessage] = useState("");
	const navigate = useNavigate();

	useEffect(() => {
		fetch(`http://localhost:8080/api/properties/${id}`)
			.then((response) => {
				if (response.status === 404) {
					navigate("/404", { replace: true });
					return null;
				}
				if (!response.ok) {
					throw new Error(
						`Erreur dans la récupération des données. Code HTTP : ${response.status}`,
					);
				}
				return response.json();
			})
			.then((data) => setHousing(data))
			.catch((error) => {
				console.error(error.message);
				setErrorMessage("Impossible de charger le logement.");
			});
	}, [id, navigate]);

	if (housing === null) {
		return (
			<main>
				{errorMessage ? <p>{errorMessage}</p> : "Chargement du logement..."}
			</main>
		);
	}

	const stars = [1, 2, 3, 4, 5];
	const [firstName, lastName] = housing.host.name.split(" ");

	return (
		<main className={styles.mainContainer}>
			<Slideshow key={housing.id} pictures={housing.pictures} />
			<div className={styles.subContainer}>
				<div className={styles.titleContainer}>
					<h1 className={styles.title}>{housing.title}</h1>
					<p className={styles.location}>{housing.location}</p>
					<div className={styles.tagContainer}>
						{housing.tags.map((tag) => (
							<p key={tag} className={styles.tag}>
								{tag}
							</p>
						))}
					</div>
				</div>
				<div className={styles.hostContainer}>
					<div className={styles.rating}>
						{stars.map((position) => (
							<img
								key={position}
								src={
									position <= Number(housing.rating) ? activeStar : inactiveStar
								}
								alt=""
								className={styles.star}
							/>
						))}
						<span className="srOnly">{`Note de ${housing.rating} sur 5`}</span>
					</div>
					<div className={styles.hostDetails}>
						<p className={styles.hostName}>
							{firstName}
							<br />
							{lastName}
						</p>
						<img
							src={housing.host.picture}
							alt={housing.host.name}
							className={styles.hostPicture}
						/>
					</div>
				</div>
			</div>
			<div className={styles.descriptionContainer}>
				<Collapse
					key={`description-${housing.id}`}
					title="Description"
					content={housing.description}
				/>

				<Collapse
					key={`equipments-${housing.id}`}
					title="Equipements"
					content={housing.equipments}
				/>
			</div>
		</main>
	);
};

export default Housing;
