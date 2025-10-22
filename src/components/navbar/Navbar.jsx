import { visibleNavPaths } from "../../navPaths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";
import Logo from "../logo/Logo";
import CurrentUser from "../currentUser/CurrentUser";

const Navbar = () => {
  return (
    <nav className="container mx-auto p-4 grid grid-cols-3">
      <Logo></Logo>
      <ul className="justify-self-center flex items-center gap-8">
        {visibleNavPaths.map((navPath) => (
          <NavigationLink
            key={navPath.id}
            path={navPath.path}
            name={navPath.name}
          ></NavigationLink>
        ))}
      </ul>
      <div className="justify-self-end">
        <CurrentUser></CurrentUser>
      </div>
    </nav>
  );
};

export default Navbar;
