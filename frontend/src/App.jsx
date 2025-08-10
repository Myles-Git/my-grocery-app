import HomePageLayout from "../src/Components/Pages/HomePageLayout";
import NavBar from "../src/Components/Layout/NavBar";
import Footer from "./Components/Layout/Footer";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import {CartProvider} from "./Components/Context/CartContext";
import { SortingProvider } from "./Components/Context/SortingContext";
import { SearcherProvider } from "./Components/Context/SearcherContext";
import { UserContext, UserProvider } from "./Components/Context/UserContext";
import AllProductsPage from "./Components/Pages/AllProductsPage";
import LoginPage from "./Components/Pages/LoginPage";
import AccountCreatorPage from "./Components/Pages/AccountCreatorPage";
import CartPage from "./Components/Pages/CartPage";
import { useContext } from "react";
import UserDashboard from "./Components/Pages/UserDashboard";
import AboutUsPage from "./Components/Pages/AboutUsPage";
import MyGroceryCardPage from "./Components/Pages/MyGroceryCard";
import QualityPage from "./Components/Pages/QualityPage";
import BonusPage from "./Components/Pages/BonusPage";
import { CategoryMenuProvider } from "./Components/Context/CategoryMenuContext";


function LoginGuard({children}){
    const {isUserLogged} = useContext(UserContext)
    if(isUserLogged){
      return <Navigate to= "/dashboard"/>
    }
    else return children;
}

function App() {

  return (
    <div className="app">
      <CartProvider>
        <SortingProvider>
          <SearcherProvider>
            <UserProvider>
              <CategoryMenuProvider>
                <Router>
                  <NavBar />
                  <Routes className="main-content">
                    <Route path="/" element={<HomePageLayout />} />
                    <Route path="/dashboard" element={<UserDashboard />} />
                    <Route path="/all-products" element={<AllProductsPage />} />
                    <Route path="/login" element={<LoginGuard> <LoginPage /> </LoginGuard>} />
                    <Route path="/register" element={<AccountCreatorPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/about-us" element={<AboutUsPage />} />
                    <Route path="/my-grocery-card" element={<MyGroceryCardPage />} />
                    <Route path="/my-grocery-quality" element={<QualityPage />} />
                    <Route path="/my-grocery-bonus" element={<BonusPage />} />
                  </Routes>
                  <Footer />
                </Router>
              </CategoryMenuProvider>
            </UserProvider>
          </SearcherProvider>
        </SortingProvider>
      </CartProvider>
    </div>
  );
}

export default App;