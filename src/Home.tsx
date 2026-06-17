import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import FormularioPage from "./pages/FormularioPage";
import EditarPage from "./pages/EditarPage";

export default function Home() {

  return (

    <>

      <Navbar />

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/nuevo" element={<FormularioPage />} />

        <Route path="/editar/:id" element={<EditarPage />} />

      </Routes>

    </>

  );
}