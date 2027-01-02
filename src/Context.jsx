import { createContext, useContext, useEffect, useState } from "react";
import { url } from "./url";
const Contextt = createContext(null);

function Context({ children }) {
    const [Toast, Settoast] = useState("");
    const [cities, Setcities] = useState([]);
    const [User, Setuser] = useState(() => {
        const isthere = localStorage.getItem("user");
        // console.log(isthere);
        return isthere ? JSON.parse(isthere) : { city: "nellore" };
    });
    // console.log(User);
    const SetUser = (data) => {
        // console.log(data, "from SetUser", typeof data);

        if (data == null || typeof data != "object") {
            localStorage.clear();
            Setuser({ city: "nellore" });
        } else {
            localStorage.setItem("user", JSON.stringify(data));
            Setuser(data);
        }
    };

    async function Getallcities() {
        const all = await fetch(`${url}/api/getcities`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const res = await all.json();
        Setcities(res.cities.map((a) => a.name));
    }
    useEffect(() => {
        Getallcities();
    }, []);
    return (
        <Contextt value={{ Settoast, Toast, SetUser, User, cities }}>
            {children}
        </Contextt>
    );
}
export function useMyContext() {
    const context = useContext(Contextt);
    return context;
}

export default Context;
