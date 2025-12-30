import { Link } from "react-router-dom";
import '../App.css';

function NavBars() {

    return (
        <>
            <div className="nav-bars">
                <nav>
                    <Link to="/">Home</Link>
                    <Link to="/incrementdecrement">IncrementDecrement</Link>
                    <Link to="/arraylist">ArrayList</Link>
                    <Link to="/formvalues">FormValues</Link>
                    <Link to="/APIIntegration">API Integration</Link>
                    <Link to="/APIIntegrationUsers">Users</Link>
                    <Link to="/Toggle">Toggle</Link>
                    <Link to="/CallBack">CallBack</Link>
                    <Link to="/Timer">Timer</Link>
                </nav>
            </div>
        </>
    );
}

export default NavBars;