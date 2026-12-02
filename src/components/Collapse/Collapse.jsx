import { useState } from "react";
import styles from "./Collapse.module.css";

const Collapse = ({ title, text }) => {
	const [isOpen, setIsOpen] = useState(false);

	const toggleCollapse = () => {
		setIsOpen((previous) => {
			return !previous;
		});
	};

	return (
		<li className={styles.collapse}>
			<button type="button" onClick={toggleCollapse} className={styles.trigger}>
				<span>{title}</span>
				<span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`} />
			</button>

			<div className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}>
				<div className={styles.panelInner}>
					<p className={styles.panelContent}>{text}</p>
				</div>
			</div>
		</li>
	);
};

export default Collapse;
