import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import { Loader } from "lucide-react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { getUser } from "./store/slices/authSlice";
import { fetchAllProducts } from "./store/slices/productSlice";

// Layout Components
import Navbar from "./components/Layout/Navbar";
import Sidebar from "./components/Layout/Sidebar";
import SearchOverlay from "./components/Layout/SearchOverlay";
import CartSidebar from "./components/Layout/CartSidebar";
import ProfilePanel from "./components/Layout/ProfilePanel";
import LoginModal from "./components/Layout/LoginModal";
import Footer from "./components/Layout/Footer";
import { IntroAnimation } from "./components/Layout/IntroAnimation";

// Pages
import Index from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const App = () => {
  const { authUser, isCheckingAuth } = useSelector((state) => state.auth);
  const { products, loading: productsLoading } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  // Check session once on mount
  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);
  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const oauthToken = params.get("token");
  if (oauthToken) {
    localStorage.setItem("token", oauthToken); // or however your axiosInstance reads the token
    dispatch(getUser());
    // Clean the token out of the URL bar
    window.history.replaceState({}, "", window.location.pathname);
  }
}, [dispatch]);

  // Load products once on mount
  useEffect(() => {
    dispatch(fetchAllProducts({
      category: "",
      price :"0-10000",
      search: "",
      rating: ""
,      availability: "",
      page: 1,
    }));
  }, [dispatch]);
  // useEffect(() => {
  //    if (authUser) {
  //      dispatch(fetchWishlist());
  //    }
  //  }, [dispatch, authUser]);

  // Block first paint only while the initial session check is in flight
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBF8F3]">
        <Loader className="w-10 h-10 animate-spin text-[#8B1E3F]" />
      </div>
    );
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#FBF8F3]">
          <IntroAnimation />
          <Navbar />
          <Sidebar />
          <SearchOverlay />
          <CartSidebar />
          <ProfilePanel />
          <LoginModal />

          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/password/reset/:token" element={<Index />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </div>

        <ToastContainer />
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;