import { useLayoutEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import routes from "./routes/routes";

export default function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // New pages open at the top; Back and Forward keep their place.
  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <Routes>
      {routes.map((route: { path: string; element: React.ReactNode }) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
}
