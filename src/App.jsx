import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import Students from "./components/pages/Students";
import AddStudent from "./components/pages/AddStudent";
import Counter from "./components/Counter";
import StudentDetail from "./components/pages/StudentDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"                        element={<Home />} />
          <Route path="/students"                element={<Students />} />
          <Route path="/students/:type/:id"      element={<StudentDetail />} />
          <Route path="/add"                     element={<AddStudent />} />
          <Route path="/counter"                 element={<Counter />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;