import PublicHome from "./pages/PublicHome";
import Login from "./auth/Login";
import ClientDashboard from "./client/ClientDashboard";
import ClientPayment from "./client/ClientPayment";
import AdminDashboard from "./admin/AdminDashboard";

function App() {
  const path = window.location.pathname;

  if (path === "/login") return <Login />;
  if (path === "/client") return <ClientDashboard />;
  if (path === "/client/payment") return <ClientPayment />;
  if (path === "/admin") return <AdminDashboard />;

  return <PublicHome />;
}

export default App;
