import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "@components/layout/PageLayout";
// Importar paginas
import Home from '@pages/Home';
import CategoriesPage from '@pages/Categories';
import ProductPage from '@pages/Product';
import NotFound from '@pages/NotFound';


export default function AppRoutes(){
  return (
    <Router>  
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categories/:slug" element={<CategoriesPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>  
  );
}