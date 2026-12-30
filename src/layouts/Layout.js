// // import { useEffect } from "react";
// // import { Box } from "@mui/material";
// // import { Outlet, useLocation } from "react-router-dom";

// // import Header from "./Header";
// // import Footer from "../pages/Footer";

// // function Layout() {
// //   const { pathname } = useLocation();

// //   // Naya page upar se khule (categories apna scroll khud sambhalta hai)
// //   useEffect(() => {
// //     if (!pathname.startsWith("/categories")) {
// //       window.scrollTo(0, 0);
// //     }
// //   }, [pathname]);

// //   return (
// //     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
// //       <Header />

// //       <Box component="main" sx={{ flexGrow: 1 }}>
// //         <Outlet />
// //       </Box>

// //       <Footer />
// //     </Box>
// //   );
// // }

// // export default Layout;

// import { Box } from "@mui/material";
// import Header from "./Header";
// import Footer from "../pages/Footer";
// import Home from "../pages/Home";
// import Categories from "../pages/Categories";
// import About_us from "../pages/About_us";
// import Contact from "../pages/Contact";

// function Layout() {
//   return (
//     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//       <Header />

//       <Box component="main" sx={{ flexGrow: 1 }}>
//         <Box component="section" id="home" sx={{ scrollMarginTop: "80px" }}>
//           <Home />
//         </Box>

//         <Box
//           component="section"
//           id="categories"
//           sx={{ scrollMarginTop: "80px" }}
//         >
//           <Categories />
//         </Box>

//         <Box component="section" id="about" sx={{ scrollMarginTop: "80px" }}>
//           <About_us />
//         </Box>

//         <Box component="section" id="contact" sx={{ scrollMarginTop: "80px" }}>
//           <Contact />
//         </Box>
//       </Box>

//       <Footer />
//     </Box>
//   );
// }

// export default Layout;

import { Box } from "@mui/material";

import Header from "./Header";
import Footer from "../pages/Footer";
import Home from "../pages/Home";
import Categories from "../pages/Categories";
import AboutUs from "../pages/About_us";
import Contact from "../pages/Contact";

const sections = [
  { id: "home", Component: Home },
  { id: "categories", Component: Categories },
  { id: "about", Component: AboutUs },
  { id: "contact", Component: Contact },
];

function Layout() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {sections.map(({ id, Component }) => (
          <Box
            key={id}
            component="section"
            id={id}
            sx={{ scrollMarginTop: "80px" }}
          >
            <Component />
          </Box>
        ))}
      </Box>

      <Footer />
    </Box>
  );
}

export default Layout;
