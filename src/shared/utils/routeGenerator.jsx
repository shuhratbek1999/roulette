import { Routes, Route } from "react-router-dom";

function useRouteGenerator(routes) {
  return (
    <Routes>
      {routes.map((route, index) => {
        if (Array.isArray(route.path)) {
          return route.path.map((path, pIndex) => (
            <Route
              key={route.url || `${path}-${pIndex}`}
              path={path}
              element={route.element}
            />
          ));
        }
        return (
          <Route
            key={route.url || index}
            path={route.path}
            element={route.element}
          />
        );
      })}
    </Routes>
  );
}

export default useRouteGenerator;
