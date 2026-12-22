import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Home from "./pages/Home";
import Post from "./pages/Post";
import SupportIntent, { slug as reportSlug } from "./reports/SupportIntent";
import Massive, { slug as massiveSlug } from "./reports/Massive";

// old links from the first site lived at /logx/<slug>
const OldPost = () => <Navigate to={`/writing/${useParams().slug}`} replace />;

// a new page starts at the top
const ScrollTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <ScrollTop />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path={`/writing/${reportSlug}`} element={<SupportIntent />} />
      <Route path={`/writing/${massiveSlug}`} element={<Massive />} />
      <Route path="/writing/:slug" element={<Post />} />
      <Route path="/logx/:slug" element={<OldPost />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
