const navPaths = [
  { id: 1, path: "/", name: "Home", isVisible: true },
  { id: 2, path: "/profile", name: "My Profile", isVisible: true },
  { id: 3, path: "/blog", name: "Blog", isVisible: false },
];

const visibleNavPaths = navPaths.filter((navPath) => navPath.isVisible);

const hiddenNavPaths = navPaths.filter(
  (navPath) => navPath.isVisible === false,
);

export { visibleNavPaths, hiddenNavPaths };
