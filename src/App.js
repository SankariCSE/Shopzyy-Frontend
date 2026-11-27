import logo from './logo.svg';
import './App.css';
// import Home from './home';
// import About from './about';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import "bootstrap/dist/js/bootstrap.bundle.min";
// import Contact from './contact';
// import Service from './service';

import Home from './project';
import Category from './category';
import Cloth from './cloth';
import Jewelery from './jewel';
import Access from './accessories';
import Watch from './watch';
import Bag from './bag';
import Footwear from './footwear';
import Contact from './contact';
import Cart from './cart'
import Checkout from './checkout';
import AdminOrders from './adminorders';
import Admincontact from './admincontact';




function App() {
  return (
    <div className="App">

{/* <BrowserRouter>
<Link to=''>home</Link>
<Link to='ab/'>about</Link>

<Routes>
  <Route path='' element={<Home/>}></Route>
   <Route path='ab/' element={<About/>}></Route>
</Routes>
</BrowserRouter> */}

{/* <BrowserRouter>
<Link to=''>Service | </Link>{" "}
<Link to='co/'> Contact</Link>

<Routes>
  <Route path='' element={<Service/>}></Route>
  <Route path='co/' element={<Contact/>}></Route>
</Routes>
</BrowserRouter> */}
 <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/cloth" element={<Cloth />} />
        <Route path="/jewel" element={<Jewelery />} />
        <Route path="/access" element={<Access />} />
        <Route path="/bag" element={<Bag/>} />
        <Route path="/foot" element={<Footwear />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/adminorders" element={<AdminOrders />} />
        <Route path="/admincontact" element={<Admincontact />} />
        
      </Routes>
    </BrowserRouter>

    </div>
  );
}

export default App;
