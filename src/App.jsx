import { GoogleOAuthProvider } from "@react-oauth/google";
import "./App.css";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Context from "./Context";

function App() {
    return (
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
            <Context>
                <div className="AppMain">
                    <Navbar />
                    <Hero />
                    <Footer />
                </div>
                <Toast />
            </Context>
        </GoogleOAuthProvider>
    );
}

export default App;
