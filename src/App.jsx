import { createContext, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PageLayout from "./Components/PageLayout";

import NewProduct from "./Components/NewProduct";

import Home from "./Components/Home";
import Product from "./Components/Product";
import Cart from "./Components/Cart";
import SearchedProduct from "./Components/SearchedProduct";
import ProductsPage from "./Components/ProductsPage";



export const CartContext = createContext();
export const CartCount = createContext();
export const SearchedProducts = createContext();

const router = createBrowserRouter([
  {
    index: "/",
    element: <PageLayout/>,

    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "/product/:productId",
        element: <Product/>,
      },
      {
        path: "cart",
        element: <Cart/>,
      },
      {
        path: ":Id",
        element: <SearchedProduct/>,
      },
      {
        path: "search",
        element: <ProductsPage/>
      },
     
    ],
  },

  {
    path: "*",
    element: <div>Products Not Found</div>,
  },
]);

function App() {
  const [value, setValue] = useState([]);
  const [count, setCount] = useState(0);
  const [searchedProducts, setSearchedProducts] = useState([]);
  return (
    <div>
      <SearchedProducts.Provider
        value={{ searchedProducts, setSearchedProducts }}
      >
        <CartCount.Provider value={{ count, setCount }}>
          <CartContext.Provider value={{ value, setValue }}>
            <RouterProvider router={router} />
          </CartContext.Provider>
        </CartCount.Provider>
      </SearchedProducts.Provider>
    </div>
  );
}

export default App;
