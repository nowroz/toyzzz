import { hiddenNavPaths, visibleNavPaths } from "../../navPaths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";
import Logo from "../logo/Logo";
import CurrentUser from "../currentUser/CurrentUser";
import { useContext } from "react";
import AuthContext from "../../contexts/AuthContext";
import { ThreeDots } from "react-loader-spinner";

const Navbar = () => {
  const { user, isLoading } = useContext(AuthContext);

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
        {isLoading && (
          <ThreeDots width={50} height={20} color="#ef233c"></ThreeDots>
        )}
        {user &&
          hiddenNavPaths.map((navPath) => (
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
