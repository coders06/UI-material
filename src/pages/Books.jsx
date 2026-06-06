import React, { useEffect, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

function Books() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const user = {
        name: "Ali",
        age: 22,
        email: "ali@gmail.com",
    };

    return (
        <div style={{ padding: 20 }}>
            {loading ? (
                <Stack spacing={2}>
                    <Skeleton variant="text" width={200} />
                    <Skeleton variant="rounded" width={300} height={60} />
                    <Skeleton variant="rounded" width={300} height={60} />
                    <Skeleton variant="rounded" width={300} height={60} />
                </Stack>
            ) : (
                <>
                    <h2>Books Page</h2>
                    <p>Name: {user.name}</p>
                    <p>Age: {user.age}</p>
                    <p>Email: {user.email}</p>
                </>
            )}
        </div>
    );
}

export default Books;