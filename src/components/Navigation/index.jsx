import { NavLink } from "react-router";

function getNavLinkClass({ isActive }) {
    return {
        color: isActive ? "#a70000" : "#000",
        textDecoration: isActive ? "underline" : null,
    };
}

export default function Navigation() {
    return (
        <nav className="h-14 text-center bg-gray-400">
            <ul className="h-full inline-flex items-center gap-6">
                <li>
                    <NavLink className="p-2" style={getNavLinkClass} to="/">
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        className="p-2"
                        style={getNavLinkClass}
                        to="/posts-list"
                    >
                        Posts list
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        className="p-2"
                        style={getNavLinkClass}
                        to="/users-list"
                    >
                        Users list
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}
