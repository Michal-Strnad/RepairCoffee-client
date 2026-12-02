import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import DefaultPage from './pages/DefaultPage.jsx';
import RequestForm from './pages/RequestForm.jsx';

function App() {
  return (
  <Router>
    <Routes>
      <Route path="/" element={<DefaultPage/>}></Route>
      <Route path="requestForm" element={<RequestForm/>}></Route>
    </Routes>
  </Router>
  );
}

export default App;