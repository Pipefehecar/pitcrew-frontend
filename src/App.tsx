import { Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar";
import ChatPage from "./pages/ChatPage";
import FeedPage from "./pages/FeedPage";
import LibraryPage from "./pages/LibraryPage";

function App() {
  return (
    <div className="flex flex-col h-full">
      <TopBar />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
