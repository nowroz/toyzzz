import { NavLink } from "react-router";

const NavigationLink = ({ path, name }) => {
  return (
    <li>
      <NavLink
        className={({ isActive, isPending }) =>
          isPending
            ? "underline decoration-accent underline-offset-4 text-lg font-semibold text-gray-400"
            : isActive
              ? "underline decoration-accent underline-offset-4 text-lg font-bold text-accent"
              : "no-underline text-lg font-medium"
        }
        to={path}
      >
        {name}
      </NavLink>
    </li>
  );
};

export default NavigationLink;
