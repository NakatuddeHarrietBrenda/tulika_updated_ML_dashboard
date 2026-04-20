import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Recommend from "./pages/RecommendationComponent";
import Sentiment from "./pages/SentimentAnalysisComponent";
import Segmentation from "./pages/Segmentation";

import ProtectedRoute from "./Auth/ProtectedRoute";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Login />} />

      {/* PROTECTED APP */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Layout><Dashboard /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/recommend" element={
        <ProtectedRoute>
          <Layout><Recommend /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/sentiment" element={
        <ProtectedRoute>
          <Layout><Sentiment /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/segmentation" element={
        <ProtectedRoute>
          <Layout><Segmentation /></Layout>
        </ProtectedRoute>
      } />

    </Routes>
  );
}

export default App;