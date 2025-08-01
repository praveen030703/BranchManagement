import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { Routes, Route } from "react-router-dom";

import BranchCreateForm from "./components/BranchCreateForm/BranchCreateForm";
import BranchList from "./components/BranchList/BranchList";
import UpdateBranch from "./components/UpdateBranch/UpdateBranch";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BranchList />} />
      <Route path="/manage" element={<BranchCreateForm />} />
      <Route path="/update/:id" element={<UpdateBranch />} />
    </Routes>
  );
}

export default App;
