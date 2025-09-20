import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Dashboard from './pages/Dashboard';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';



function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* <Route path = "/" element = {<Layout />} />
          <Route index element = {<HomePage />} /> */}
          <Route path = "login" element = {<Login />} />
          <Route path = "signup" element = {<Signup />}/>
          <Route path = "dashboard" element = {<Dashboard />}/>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
