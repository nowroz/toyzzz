import { hiddenNavPaths, visibleNavPaths } from "../../navPaths/navPaths";
import NavigationLink from "../navigationLink/NavigationLink";
import Logo from "../logo/Logo";
import CurrentUser from "../currentUser/CurrentUser";
import { useContext } from "react";
import AuthContext from "../../contexts/AuthContext";
import { ThreeDots } from "react-loader-spinner";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const { user, isLoading } = useContext(AuthContext);

  return (
    <nav className="container mx-auto my-6 px-4 grid grid-cols-2 sm:grid-cols-3">
      <div className="block md:hidden dropdown dropdown-end sm:dropdown-start order-1 sm:order-0 z-99 justify-self-end sm:justify-self-start">
        <div
          tabIndex={0}
          role="button"
          className="btn m-1 border-none bg-transparent hover:shadow-none"
        >
          <FaBars size={24}></FaBars>
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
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
          <div className="block sm:hidden mx-2 mt-4">
            <CurrentUser></CurrentUser>
          </div>
        </ul>
      </div>
      <Logo></Logo>
      <ul className="justify-self-center hidden md:flex items-center gap-8">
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
      <div className="hidden sm:block justify-self-end">
        <CurrentUser></CurrentUser>
      </div>
    </nav>
  );
};

export default Navbar;
