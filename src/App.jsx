import "./App.css";
import { Route, Routes } from "react-router";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import About from "./pages/About";
import Home from "./pages/Home";
import Housing from "./pages/Housing";
import NotFound from "./pages/NotFound/NotFound";

const App = () => {
	return (
		<>
			<Header></Header>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="about" element={<About />} />
				<Route path="/housing/:housingId/details" element={<Housing />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
			<Footer></Footer>
		</>
	);
};

export default App;
