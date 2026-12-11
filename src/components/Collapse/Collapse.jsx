import { useState } from "react";
import styles from "./Collapse.module.css";

const Collapse = ({ title, content }) => {
	const [isOpen, setIsOpen] = useState(false);

	const toggleCollapse = () => {
		setIsOpen((previous) => {
			return !previous;
		});
	};

	const isValidTitle = typeof title === "string" && title.trim().length > 0;
	const isContentValid =
		(typeof content === "string" && content.trim().length > 0) ||
		Array.isArray(content);

	if (!isValidTitle || !isContentValid) {
		return <h2>Impossible de charger l'élément.</h2>;
	}

	const panelContent =
		typeof content === "string" ? (
			<p className={styles.panelContent}>{content}</p>
		) : (
			<ul className={styles.panelContent}>
				{content.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		);

	return (
		<div className={styles.collapse}>
			<h2>
				<button
					type="button"
					onClick={toggleCollapse}
					className={styles.trigger}
				>
					<span>{title}</span>
					<span
						className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}
					/>
				</button>
			</h2>

			<div className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}>
				<div className={styles.panelInner}>{panelContent}</div>
			</div>
		</div>
	);
};

export default Collapse;
