import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../layouts/Layout";

// import Home from "../pages/Home";
// import AboutUs from "../pages/About_us";
// import Categories from "../pages/Categories";
// import Contact from "../pages/Contact";

function RouteList() {
  return (
    // <Routes>
    //   <Route path="/" element={<Layout />}>
    //     <Route index element={<Navigate to="/home" replace />} />
    //     <Route path="home" element={<Home />} />
    //     <Route path="about_us" element={<AboutUs />} />
    //     <Route path="categories/:slug?" element={<Categories />} />
    //     <Route path="contact" element={<Contact />} />
    //     <Route path="*" element={<Navigate to="/home" replace />} />
    //   </Route>
    // </Routes>
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default RouteList;
