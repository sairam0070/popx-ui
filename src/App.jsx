import { useState } from "react";
import Landing from "./components/Landing";
import Login from "./components/Login";
import Register from "./components/Register";
import AccountSettings from "./components/AccountSettings";
import BottomNav from "./components/BottamNav";

export default function App() {
  const [page, setPage] = useState(0);

  const screens = [
    <Landing goCreate={() => setPage(2)} goLogin={() => setPage(1)} />,
    <Login onSuccess={() => setPage(2)} />,
    <Register onSuccess={() => setPage(3)} />,
    <AccountSettings />
  ];

  return (
    <div className="app">
      <div className="card">
        <div className="content">{screens[page]}</div>

        <BottomNav
          page={page}
          total={screens.length}
          onBack={() => setPage(p => Math.max(p - 1, 0))}
          onNext={() => setPage(p => Math.min(p + 1, screens.length - 1))}
          onHome={() => setPage(0)}
        />
      </div>
    </div>
  );
}
