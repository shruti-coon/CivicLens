import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AIAssistant from "./pages/AIAssistant";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Analytics from "./pages/Analytics";
import Dashboard from "./pages/Dashboard";
import ReportIssue from "./pages/ReportIssue";
import MyComplaints from "./pages/MyComplaints";
import ExploreIssues from "./pages/ExploreIssues";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />

        <main className="main-content">
          <Topbar />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/report-issue" element={<ReportIssue />} />
              <Route path="/my-complaints" element={<MyComplaints />} />
              <Route path="/explore-issues" element={<ExploreIssues />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="*" element={<Navigate to="/" replace />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;