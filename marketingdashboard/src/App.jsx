
import DashboardPage from "./components/pages/DashboardPage";
import { PaginationProvider } from "./context/PaginationContext";
import './styles/global.css'
import "./App.css";
export default function App() {

  return <>
    <PaginationProvider>
      <DashboardPage />
    </PaginationProvider>
  </>;
}
