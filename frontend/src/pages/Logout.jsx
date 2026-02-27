import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout({ setUser }) {
	const navigate = useNavigate();
	useEffect(() => {
		// Send logout request to backend
		fetch("http://localhost:5001/auth/logout", {
			method: "POST",
			credentials: "include",
			headers: {
				"Content-Type": "application/json"
			}
		})
			.then(() => {
				setUser(null);
				navigate("/login");
			})
			.catch(() => {
				setUser(null);
				navigate("/login");
			});
	}, [setUser, navigate]);
	return null;
}
export default Logout;