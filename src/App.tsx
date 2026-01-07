import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormPage from "./components/form";
import SuccessPage from "./components/success";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}
