import { useState, useEffect } from "react";

function APIIntegrationUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error:", error);
                setLoading(false);
            });
    }, []);

    if (loading)
        return <p>Loading...</p>

    return (
        <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>
    );
}

export default APIIntegrationUsers;