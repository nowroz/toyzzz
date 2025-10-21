import { visibleNavPaths } from "../../navPaths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";
import Logo from "../logo/Logo";
import CurrentUser from "../currentUser/CurrentUser";

const Navbar = () => {
  return (
    <nav className="container mx-auto p-4 flex items-center justify-between">
      <Logo></Logo>
      <ul className="flex items-center gap-8">
        {visibleNavPaths.map((navPath) => (
          <NavigationLink
            key={navPath.id}
            path={navPath.path}
            name={navPath.name}
          ></NavigationLink>
        ))}
      </ul>
      <CurrentUser></CurrentUser>
    </nav>
  );
};

export default Navbar;
