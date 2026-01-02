import Home from "./components/Home";
import Login from "./components/Login";
import NavigateBar from "./components/NavigateBar";
import { Newproduct } from "./components/Newproduct";
import NotFound from "./components/NotFound";
import Prod from "./components/Prod";
import Product from "./components/Product";
import Productdetails from "./components/Productdetails";
import SignUp from "./components/SignUp";
import TodoApp from "./components/TodoApp";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "bootstrap/dist/css/bootstrap.min.css"; 

import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import UpdateProduct from "./components/UpdateProduct";

function App() {
  
  return (
    <div className="app">
      <Router>
        <NavigateBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />}>
            <Route index element={<Prod />} />
            <Route path="list" element={<Prod />} />
            <Route path="details" element={<Productdetails />} />
          </Route>
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/TodoApp" element={<TodoApp />} />
          <Route path="/login/" element={<Login />} />
          <Route path="/newproduct/" element={<Newproduct />} />
          <Route path="/Updateproduct/:id" element={<UpdateProduct/>} />

          <Route path="*" elememt={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
