const navPaths = [
  { id: 1, path: "/", name: "Home", isVisible: true },
  { id: 2, path: "/profile", name: "My Profile", isVisible: true },
];

const visibleNavPaths = navPaths.filter((navPath) => navPath.isVisible);

export { visibleNavPaths };
