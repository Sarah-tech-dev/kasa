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
			<div className={styles.content}>
				{content.map((item) => (
					<Collapse
						key={item.id}
						title={item.title}
						content={item.text}
					/>
				))}
			</div>
		</main>
	);
};

export default About;
