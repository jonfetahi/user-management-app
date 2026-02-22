import Users from "./Users";
import UserDetails from "./UserDetails";
import HomePage from "./HomePage";

export const AllRoutes = [
    {
        path: "/users",
        element: <Users />,
    },
    {
        path: "/users/:id",
        element: <UserDetails />,
    },
    {
        path: "/",
        element: <HomePage />,
    }
];