import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Invoice from './pages/Invoice';
import { tokenStorage } from './api/token';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    if (tokenStorage.isAuthenticated()) {
      setIsAuthenticated(true);
      setCurrentPage('products');
    }
  }, []);

  const switchToRegister = () => setCurrentPage('register');
  const switchToLogin = () => setCurrentPage('login');

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('products');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
    setInvoiceData(null);
  };

  const navigateToCart = () => setCurrentPage('cart');
  const navigateToProducts = () => setCurrentPage('products');
  const navigateToInvoice = (data) => {
    setInvoiceData(data);
    setCurrentPage('invoice');
  };

  const renderPage = () => {
    if (!isAuthenticated) {
      return currentPage === 'login' ? (
        <Login onSwitchToRegister={switchToRegister} onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Register onSwitchToLogin={switchToLogin} />
      );
    }

    switch (currentPage) {
      case 'products':
        return <Products onLogout={handleLogout} onNavigateToCart={navigateToCart} />;
      case 'cart':
        return <Cart onNavigateToProducts={navigateToProducts} onNavigateToInvoice={navigateToInvoice} />;
      case 'invoice':
        return <Invoice invoiceData={invoiceData} onNavigateToProducts={navigateToProducts} />;
      default:
        return <Products onLogout={handleLogout} onNavigateToCart={navigateToCart} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
