import image from "../../assets/about-image.png";
import Collapse from "../../components/Collapse/Collapse";
import styles from "./About.module.css";
import { content } from "./Content";

const About = () => {
	return (
		<main className={styles.mainContainer}>
			<div className={styles.banner}>
				<img
					src={image}
					alt="Paysage de montagne"
					className={styles.homeImage}
				/>
			</div>
			<ul className={styles.content}>
				{content.map((content) => (
					<Collapse
						key={content.id}
						id={content.id}
						title={content.title}
						text={content.text}
					></Collapse>
				))}
			</ul>
		</main>
	);
};

export default About;
