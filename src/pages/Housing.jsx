import { useParams } from "react-router";

const Housing = () => {
	const { housingId } = useParams();
	return <h2>Fiche logement : {housingId}</h2>;
};

export default Housing;
