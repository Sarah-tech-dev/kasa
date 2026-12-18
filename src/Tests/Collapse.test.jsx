import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Collapse from "../components/Collapse/Collapse";
import styles from "../components/Collapse/Collapse.module.css";

const collapse = {
	title: "Titre du bouton d'ouverture",
	stringContent: "Paragraphe contenu dans le collapse",
	secondTitle: "Titre du bouton d'ouverture 2",
	secondStringContent: "Paragraphe contenu dans le collapse 2",
	arrayContent: [
		"premier élément du tableau",
		"second élément du tableau",
		"troisième élément du tableau",
	],
	emptyArray: [],
};
const invalidValues = ["", " ", null, undefined, {}];
const errorMessage = "Impossible de charger l'élément.";

describe("Collapse : données valides", () => {
	test("affiche le titre du bouton d'ouverture", () => {
		render(
			<Collapse title={collapse.title} content={collapse.stringContent} />,
		);
		const button = screen.getByRole("button");
		expect(button.textContent).toBe(collapse.title);
	});

	test("affiche le contenu du collapse ayant un paragraphe en entrée", () => {
		render(
			<Collapse title={collapse.title} content={collapse.stringContent} />,
		);
		const content = screen.getByText(collapse.stringContent);

		expect(content.tagName).toBe("P");
		expect(content.textContent).toBe(collapse.stringContent);
	});

	test("affiche le contenu du collapse ayant un tableau en entrée", () => {
		render(<Collapse title={collapse.title} content={collapse.arrayContent} />);

		const list = screen.getByRole("list");
		const items = screen.getAllByRole("listitem");

		expect(list.tagName).toBe("UL");
		expect(items).toHaveLength(collapse.arrayContent.length);

		expect(items.map((item) => item.textContent)).toEqual(
			collapse.arrayContent,
		);
	});

	test("affiche le contenu du collapse ayant un tableau vide en entrée", () => {
		render(<Collapse title={collapse.title} content={collapse.emptyArray} />);

		const list = screen.getByRole("list");

		expect(list.tagName).toBe("UL");
		expect(list.children.length).toBe(0);
	});
});

describe("Collapse : ouverture/fermeture", () => {
	test("ouvre puis referme le contenu", () => {
		const { container } = render(
			<Collapse title={collapse.title} content={collapse.stringContent} />,
		);

		const button = screen.getByRole("button", { name: collapse.title });
		const panel = container.querySelector(`.${styles.panel}`);

		expect(panel).not.toBeNull();
		expect(panel.classList.contains(styles.panelOpen)).toBe(false);

		fireEvent.click(button);
		expect(panel.classList.contains(styles.panelOpen)).toBe(true);

		fireEvent.click(button);
		expect(panel.classList.contains(styles.panelOpen)).toBe(false);
	});

	test("ouvre puis referme le contenu lorsqu'il y a 2 éléments collapse", () => {
		const { container } = render(
			<>
				<Collapse title={collapse.title} content={collapse.stringContent} />
				<Collapse
					title={collapse.secondTitle}
					content={collapse.secondStringContent}
				/>
			</>,
		);

		const panels = container.querySelectorAll(`.${styles.panel}`);

		expect(panels).toHaveLength(2);

		const panel1 = panels[0];
		const panel2 = panels[1];
		const button = screen.getByRole("button", { name: collapse.title });

		expect(panel1).not.toBeNull();
		expect(panel2).not.toBeNull();
		expect(panel1.classList.contains(styles.panelOpen)).toBe(false);
		expect(panel2.classList.contains(styles.panelOpen)).toBe(false);

		fireEvent.click(button);
		expect(panel1.classList.contains(styles.panelOpen)).toBe(true);
		expect(panel2.classList.contains(styles.panelOpen)).toBe(false);

		fireEvent.click(button);
		expect(panel1.classList.contains(styles.panelOpen)).toBe(false);
		expect(panel2.classList.contains(styles.panelOpen)).toBe(false);
	});
});

describe("Collapse : données invalides", () => {
	test.each(invalidValues)(
		"affiche le message d'erreur lorsque content vaut '%s'",
		(value) => {
			render(<Collapse title={collapse.title} content={value} />);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque title vaut '%s'",
		(value) => {
			render(<Collapse title={value} content={collapse.stringContent} />);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque title et content valent '%s'",
		(value) => {
			render(<Collapse title={value} content={value} />);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);
});
