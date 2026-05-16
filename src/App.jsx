import { Routes, Route } from "react-router";
import Layout from "./componensts/Layout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";


function App() {
  return (
    <div className="mx-auto max-w-full">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductDetailsPage />} /> 
        </Route>
      </Routes>
    </div>
  );
}

export default App;
