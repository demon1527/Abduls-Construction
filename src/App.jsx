import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";

const routes = {
  "/": Home,
  "/about": About,
  "/services": ServicesPage,
  "/projects": ProjectsPage,
  "/contact": ContactPage,
};

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = routes[pathname];
  return (
    <>
      <Navbar />
      <main className="page-transition">{Page ? <Page /> : <div className="container section-pad"><h1>Page not found</h1><a href="/">Return home</a></div>}</main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
