import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './components/Header';
import { Routes, Route } from 'react-router-dom'; 
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail'; 

function App() {
  return (
    <>
      <Header />
      <main className="container">
        
        <Routes>
          
          {/* rota 1*/}
          <Route path="/" element={<ProductList />} /> 
          
          {/* rota 2*/}
          <Route path="/produto/:id" element={<ProductDetail />} />

        </Routes>

      </main>
      
      <footer className="text-center mt-4">
        <hr className="my-4" />
        <p class='footer'>Vinyl Empire &copy; 2025</p>
      </footer>
    </>
  );
}

export default App;