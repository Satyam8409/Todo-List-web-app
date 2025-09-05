import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";

export default function AdminPanel() {
    const [user, setUser] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axiosClient.get('/user/allUser');
                // The server response is an object with a 'user' key containing the array
                setUser(response.data.user);
            } catch (error) {
                console.error("Failed to fetch users:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (isLoading) {
        return <div>Loading users...</div>;
    }

    if (user.length === 0) {
        return <div>No users found.</div>;
    }

    return (
        <>
            <h1>Admin Panel</h1>
            {user.map((u) => (
                <div key={u._id} className="card w-96 bg-base-100 shadow-xl m-4">
                    <div className="card-body">
                        <h2 className="card-title">Name: {u.firstName}</h2>
                        <p>Email: {u.emailId}</p>
                    </div>
                </div>
            ))}
        </>
    );
}