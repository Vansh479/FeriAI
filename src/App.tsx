import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ChatInterface from './components/ChatInterface';
import Watchlist from './pages/Watchlist';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ChatInterface />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
