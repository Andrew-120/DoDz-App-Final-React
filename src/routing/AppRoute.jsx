import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import Posts from "../pages/Posts/Posts";
import Register from './../pages/auth/Register/Register';
import NotFound from './../pages/auth/NotFound/NotFound';
import Login from './../pages/auth/Login/Login';
import ProtectedRoutes from "./ProtectedRoutes";
import ProtectedAuthRoutes from "./ProtectedAuthRoutes";
import PostDetails from "../pages/PostDetails/PostDetails";
import Profile from "../pages/auth/Profile/Profile";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {
                index: true,
                element: (
                    <ProtectedRoutes>
                        <Posts/>
                    </ProtectedRoutes>
                )
            },
            {
                path: '/posts',
                element: (
                    <ProtectedRoutes>
                        <Posts/>
                    </ProtectedRoutes>
                ) 
            },
            {
                path: '/profile',
                element: (
                    <ProtectedRoutes>
                        <Profile/>
                    </ProtectedRoutes>
                ) 
            },
            {
                path: '/posts/:id',
                element: (
                    <ProtectedRoutes>
                        <PostDetails/>
                    </ProtectedRoutes>
                ) 
            },
            {
                path: '/login',
                element: (
                    <ProtectedAuthRoutes>
                        <Login/>
                    </ProtectedAuthRoutes>
                )
            },
            {
                path: '/register',
                element: (
                    <ProtectedAuthRoutes>
                        <Register/>
                    </ProtectedAuthRoutes>
                ) 
            },
            // {
            //     path: '/change-password',
            //     element: (
            //         <ProtectedAuthRoutes>
                        
            //         </ProtectedAuthRoutes>
            //     )
            // },
            {
                path: '*',
                element: <NotFound/> 
            }
        ]
    }
])