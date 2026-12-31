import './App.css';
import './styles/generic.css';
import './styles/buy.css'
import './styles/admin.css'
import './styles/footer.css'
import './styles/home.css'
import './styles/nav.css'
import './styles/content.css'
import './styles/groceries.css'
import './styles/loaderror.css'
import './styles/search.css'
import './styles/about.css'
import './styles/item.css'
import './styles/profile.css';
import './styles/userinfo.css';
import './styles/login.css';
import './styles/responsive.css';
import './styles/extras.css';
import './styles/refresh.css';




import React, { Suspense, lazy, useEffect } from 'react';
import Navigation from './components/navigation';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Back from './components/back';
import { SkeletonPage } from './components/Skeleton';
import { setCanonical, setDescription, setSocialTitle, setSocialImage } from './components/seo';

// Pages other than the home page load only when someone opens them.
const Products = lazy(() => import('./pages/Products'));
const Items = lazy(() => import('./pages/items'));
const Buy = lazy(() => import('./pages/Buy'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Search = lazy(() => import('./pages/Search'));
const Admin = lazy(() => import('./pages/admin'));
const Edit = lazy(() => import('./pages/Edit'));
const Delete = lazy(() => import('./pages/Delete.jsx'));
const Create = lazy(() => import('./pages/Create'));
const Display = lazy(() => import('./pages/display'));
const AboutUsPage = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const NotFoundPage = lazy(() => import('./pages/NotFound'));
const Profile = lazy(() => import('./pages/profile'));
const GroceriesPage = lazy(() => import('./pages/Groceries'));

const RouteMeta = () => {
  const location = useLocation();
  useEffect(() => {
    const keepQuery = ['/items', '/products'].includes(location.pathname);
    setCanonical(location.pathname + (keepQuery ? location.search : ''));
    setDescription();
    setSocialTitle('Buyverse | Rizz Store');
    setSocialImage();
    if (!location.hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    // Sections such as /groceries#drinks-section appear once the products load.
    let tries = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(location.hash.slice(1));
      tries += 1;
      if (target) target.scrollIntoView();
      if (target || tries > 20) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, [location.pathname, location.search, location.hash]);
  return null;
};

function App() {
  return (
    <Router>
      <RouteMeta />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation />
      <Back/>
      <main id="main-content" tabIndex="-1">
      <Suspense fallback={<SkeletonPage />}>
      <Routes>
        <Route path="/" exact element={<Home />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/create" element={<Create />} />
        <Route path="/items" element={<Items />} />
        <Route path="/display" element={<Display />} />
        <Route path="/groceries" element={<GroceriesPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Register" element={<Register />} /> 
        <Route path="/Search" element={<Search />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/Delete" element={<Delete />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFoundPage />} /> 
      </Routes>
      </Suspense>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
