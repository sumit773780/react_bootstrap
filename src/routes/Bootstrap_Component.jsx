import { createBrowserRouter, Navigate } from "react-router-dom";
import Rootlayout from "../layout/Rootlayout";
// non interactive
import Home from "../pages/Non-Intreactive/Home";
import RBBadges from "../pages/Non-Intreactive/RBBadges";
import RBBreadcrumbs from "../pages/Non-Intreactive/RBBreadcrumbs";
import RBButtonGroup from "../pages/Non-Intreactive/RBButtonGroup";
import RBButtons from "../pages/Non-Intreactive/RBButtons";
import RBCards from "../pages/Non-Intreactive/RBCards";
import RBFigures from "../pages/Non-Intreactive/RBFigures";
import RBImages from "../pages/Non-Intreactive/RBImages";
import RBPaginaton from "../pages/Non-Intreactive/RBPaginaton";
import RBProgressBar from "../pages/Non-Intreactive/RBProgressBar";
import RBSpinner from "../pages/Non-Intreactive/RBSpinner";
import RBTables from "../pages/Non-Intreactive/RBTables";
// interactive
import RBListGroup from "../pages/Non-Intreactive/RBListGroup";
import RBAccordion from "../pages/Interactive/RBAccordion";
import RBCarousel from "../pages/Interactive/RBCarousel";
import RBDropdowns from "../pages/Interactive/RBDropdowns";
import RBModal from "../pages/Interactive/RBModal";
import RBNavBarOffcanvas from "../pages/Interactive/RBNavBarOffcanvas";
import RBNavTabs from "../pages/Interactive/RBNavTabs";
import RBOverlays from "../pages/Interactive/RBOverlays";
import RBForms from "../pages/Interactive/RBForms";
// form
import RBForm from "../pages/Form/RBForm";
import RBFWithYup from "../pages/Form/RBFWithYup";
import RBHForm from "../pages/Form/RBHForm";
import NotFound404 from "../pages/NotFound404";
import Blog from "../pages/blogs/Blog";
import CustomHook from "../pages/hooks/CustomHook";
import CustomToggle from "../pages/hooks/CustomToggle";
import FetchApi from "../pages/api/FetchApi";


export const router = createBrowserRouter(
    [
        {path:"*", element:<Navigate to="/404"/>},
        {path:"/404", element: <NotFound404/>},
        {
            path: "/",
            element: <Rootlayout />,
            children: [
                { path: "/home", element: <Home /> },
                { path: "/badges", element: <RBBadges /> },
                { path: "/breadcrumbs", element: <RBBreadcrumbs /> },
                { path: "/buttongroup", element: <RBButtonGroup /> },
                { path: "/buttons", element: <RBButtons /> },
                { path: "/cards", element: <RBCards /> },
                { path: "/figures", element: <RBFigures /> },
                { path: "/images", element: <RBImages /> },
                { path: "/listgroup", element: <RBListGroup /> },
                { path: "/pagination", element: <RBPaginaton /> },
                { path: "/progressbar", element: <RBProgressBar /> },
                { path: "/spinner", element: <RBSpinner /> },
                { path: "/tables", element: <RBTables /> },
                { path: "/accordion", element: <RBAccordion /> },
                { path: "/carousel", element: <RBCarousel /> },
                { path: "/dropdown", element: <RBDropdowns /> },
                { path: "/modal", element: <RBModal /> },
                { path: "/navbar", element: <RBNavBarOffcanvas /> },
                { path: "/navtab", element: <RBNavTabs /> },
                { path: "/overlays", element: <RBOverlays /> },
                { path: "/forms", element: <RBForms /> },
                { path: "/form", element: <RBForm /> },
                {path: "/form-with-yup", element:<RBFWithYup/>},
                {path: "/form-with-reacthook", element:<RBHForm/>},
                {path: "/blog", element:<Blog/>},

                {path: "/custom-hook", element:<CustomHook/>},
                {path: "/custom-toggle", element:<CustomToggle/>},
                {path: "/fetch-api", element:<FetchApi/>},
            ]
        }
    ]
)
