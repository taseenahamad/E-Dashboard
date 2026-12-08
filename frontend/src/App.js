import './App.css';
import Nav from './components/nav';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/footer';
import SignUp from './components/signup';
import PrivateComponent from './components/PrivateComponent';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
          <Nav/>
          <Routes>

            <Route element = {<PrivateComponent/>}>
            <Route path = "/" element ={<h1>Product Listing Component</h1>}/>
            <Route path = "/add" element ={<h1>Add Product Listing Component</h1>}/>
            <Route path = "/update" element ={<h1>Update Product Listing Component</h1>}/>
            <Route path = "/logout" element ={<h1>Logout Listing Component</h1>}/>
            <Route path = "/profile" element ={<h1>Profile Product Listing Component</h1>}/>
            </Route>
            <Route path = "/signup" element ={<SignUp/>}/>
          </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  );
}

export default App;
