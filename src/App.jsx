import { BrowserRouter, Route, Routes } from "react-router";
import DefaultLayout from "@/layouts/DefaultLayout";
import Home from "@/pages/Home";
import PostsList from "@/pages/PostsList";
import UsersList from "@/pages/UsersList";
import NotFound from "@/pages/NotFound";

function App() {
    return (
        <BrowserRouter basename="/f8-fullstack-day40">
            <Routes>
                <Route element={<DefaultLayout />}>
                    <Route index element={<Home />} />
                    <Route path="/posts-list" element={<PostsList />} />
                    <Route path="/users-list" element={<UsersList />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
