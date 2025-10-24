import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import UrlShortener from './components/UrlShortener';
import DashboardPage from './components/DashboardPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import PrivateRoute from './components/PrivateRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <Navigation />
        <main className="flex-1 w-full max-w-7xl mx-auto p-6 md:p-8">
          <Routes>
            <Route path="/" element={<UrlShortener />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;