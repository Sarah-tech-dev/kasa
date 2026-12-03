import { useState } from "react";
import arrowNext from "../../assets/arrow-next.svg";
import arrowPrevious from "../../assets/arrow-previous.svg";
import styles from "./Slideshow.module.css";

const Slideshow = ({ pictures }) => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const altText = "Prise de vue du logement";

	if (pictures.length === 0) {
		return <p>Il n'y a pas de photo de ce logement.</p>;
	}

	if (pictures.length === 1) {
		return (
			<div className={styles.slideshowContainer}>
				<img src={pictures[0]} alt={altText} className={styles.picture} />
			</div>
		);
	}

	const nextPicture = () => {
		setCurrentIndex((previousIndex) => {
			return (previousIndex + 1) % pictures.length;
		});
	};

	const previousPicture = () => {
		setCurrentIndex((previousIndex) => {
			return (previousIndex - 1 + pictures.length) % pictures.length;
		});
	};

	return (
		<div className={styles.slideshowContainer}>
			<button
				type="button"
				onClick={previousPicture}
				className={styles.previousBtn}
			>
				<img
					src={arrowPrevious}
					alt="Prise de vue précédente"
					className={styles.arrow}
				/>
			</button>
			<img
				src={pictures[currentIndex]}
				alt={altText}
				className={styles.picture}
			/>
			<button type="button" onClick={nextPicture} className={styles.nextBtn}>
				<img
					src={arrowNext}
					alt="Prise de vue suivante"
					className={styles.arrow}
				/>
			</button>
			<p className={styles.counter}>
				{currentIndex + 1} / {pictures.length}
			</p>
		</div>
	);
};

export default Slideshow;
