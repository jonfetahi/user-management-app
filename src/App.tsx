import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AllRoutes } from "./pages/Routes";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {AllRoutes.map(({ path, element }, index) => (
                    <Route key={index} path={path} element={element}/>
                ))}
            </Routes>
        </BrowserRouter>
    );
}

export default App;