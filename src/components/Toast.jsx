import { useEffect, useState } from "react";
import { useMyContext } from "../Context";
import "../styles/Toast.css";
function Toast() {
    const { Toast, Settoast } = useMyContext();
    const [Show, Setshow] = useState(false);
    useEffect(() => {
        if (Toast == "" || Toast == undefined) return;
        Setshow(true);
        setTimeout(() => {
            Setshow(false);
        }, 2000);
        setTimeout(() => {
            Settoast("");
        }, 2200);
    }, [Toast]);
    return (
        <div className={`Toast ${!Show ? "dont" : ""}`}>
            <p className="Toastmessage">{Toast}</p>
        </div>
    );
}

export default Toast;
