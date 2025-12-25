import { matchPath } from "react-router-dom";

export const getRouteMeta = (pathname, menuItems) => {
  return menuItems.find(item =>
    matchPath(
      { path: item.path, end: true },
      pathname
    )
  );
};
