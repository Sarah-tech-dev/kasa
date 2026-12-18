import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, expect, test } from "vitest";
import Card from "../components/Card/Card";

const housing = {
	id: "123abc",
	title: "Appartement cosy",
	cover: "/logement.jpg",
	link: "/housing/123abc/details",
};
const invalidValues = ["", " ", null, undefined, {}];
const errorMessage = "Impossible de charger l'élément.";

describe("Card : données valides", () => {
	beforeEach(() => {
		render(
			<MemoryRouter>
				<Card id={housing.id} title={housing.title} cover={housing.cover} />
			</MemoryRouter>,
		);
	});

	test("affiche le titre du logement", () => {
		const heading = screen.getByRole("heading", { level: 2 });

		expect(heading.textContent).toBe(housing.title);
	});

	test("affiche l'image du logement", () => {
		const cover = screen.getByAltText("");

		expect(cover).not.toBeNull();
		expect(cover.getAttribute("src")).toBe(housing.cover);
	});

	test("affiche le lien de redirection", () => {
		const link = screen.getByRole("link");

		expect(link.getAttribute("href")).toBe(housing.link);
	});
});

describe("Card : rerender", () => {
	test("met à jour le titre lorsque la prop change", () => {
		const { rerender } = render(
			<MemoryRouter>
				<Card id={housing.id} title={housing.title} cover={housing.cover} />
			</MemoryRouter>,
		);

		const heading = screen.getByRole("heading", { level: 2 });

		expect(heading.textContent).toBe(housing.title);

		rerender(
			<MemoryRouter>
				<Card
					id="123abc"
					title="Appartement des années 60"
					cover="/logement.jpg"
				/>
			</MemoryRouter>,
		);

		const updatedHeading = screen.getByRole("heading", { level: 2 });

		expect(updatedHeading.textContent).toBe("Appartement des années 60");
	});
});

describe("Card : données invalides", () => {
	test.each(invalidValues)(
		"affiche le message d'erreur lorsque id vaut '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={value} title={housing.title} cover={housing.cover} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque title vaut '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={housing.id} title={value} cover={housing.cover} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque cover vaut '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={housing.id} title={housing.title} cover={value} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque id et title valent '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={value} title={value} cover={housing.cover} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque id et cover valent '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={value} title={housing.title} cover={value} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque title et cover valent '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={housing.id} title={value} cover={value} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);

	test.each(invalidValues)(
		"affiche le message d'erreur lorsque id, title et cover valent '%s'",
		(value) => {
			render(
				<MemoryRouter>
					<Card id={value} title={value} cover={value} />
				</MemoryRouter>,
			);

			const heading = screen.getByRole("heading", { level: 2 });

			expect(heading.textContent).toBe(errorMessage);
		},
	);
});
