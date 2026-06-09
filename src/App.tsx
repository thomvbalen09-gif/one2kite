/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Lessons } from "./pages/Lessons";
import { PrivateLesson } from "./pages/PrivateLesson";
import { Locations } from "./pages/Locations";
import { Reviews } from "./pages/Reviews";
import { FAQ } from "./pages/FAQ";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="lessen" element={<Lessons />} />
        <Route path="prive-les" element={<PrivateLesson />} />
        <Route path="locaties" element={<Locations />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="faq" element={<FAQ />} />
        {/* Fallbacks for undefined routes */}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

