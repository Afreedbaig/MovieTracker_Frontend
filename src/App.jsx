import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Context from "./Context";

function App() {
    return (
        <Context>
            <div className="AppMain">
                <Navbar />
                <Hero />
            </div>
            <Toast />
        </Context>
    );
}

export default App;
