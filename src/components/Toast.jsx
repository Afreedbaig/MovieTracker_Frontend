import { useEffect, useState } from "react";
import { useMyContext } from "../Context";
import "../styles/Toast.css";
function Toast() {
    const { Toast, Settoast } = useMyContext();
    const [Show, Setshow] = useState(false);
    console.log();
    useEffect(() => {
        if (Toast == "" || typeof Toast != "string") return;
        Setshow(true);
        setTimeout(() => {
            Setshow(false);
        }, 3000);
        setTimeout(() => {
            Settoast("");
        }, 3500);
    }, [Toast]);
    return (
        <div className={`Toast ${!Show ? "dont" : ""}`}>
            <p className="Toastmessage">{Toast}</p>
        </div>
    );
}

export default Toast;
