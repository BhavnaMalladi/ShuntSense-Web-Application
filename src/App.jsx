import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import AuthChoice from './pages/AuthChoice';
import Signup from './pages/Signup';
import Login from './pages/Login';
import SymptomLog from './pages/SymptomLog';
import SymptomHistory from './pages/SymptomHistory';
import Appointments from './pages/Appointments';
import NPHInfo from './pages/NPHInfo';
import Resources from './pages/Resources';
import Chatbot from './pages/Chatbot';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/auth-choice" element={<AuthChoice />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Authenticated Routes */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/symptoms" element={<SymptomLog />} />
          <Route path="/symptoms/history" element={<SymptomHistory />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/info" element={<NPHInfo />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/chat" element={<Chatbot />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
