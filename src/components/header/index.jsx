import React from "react";
import StyledBadge from "./badge";
import { NavLink } from "react-router";
import {
  basketRoute,
  homeRoute,
  loginRoute,
  signUpRoute,
} from "../../constant/routes";

function Header() {
  return (
    <nav className="bg-blue-500 text-white shadow-gray-300 shadow-sm px-9 py-5">
      <ul className="flex justify-between items-center font-medium text-lg">
        <li>
          <NavLink to={homeRoute}>Home</NavLink>
        </li>
        <li>
          <NavLink to={signUpRoute}>Sign Up</NavLink>
        </li>
        <li>
          <NavLink to={loginRoute}>Login</NavLink>
        </li>
        <li>
          <NavLink to={basketRoute}>
            <StyledBadge />
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
