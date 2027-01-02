import { useState } from "react";
import "../styles/LogSign.css";
import Button from "./Button";
import { useMyContext } from "../Context";
import Toast from "./Toast";
import { url } from "../url";
import { useGoogleLogin } from "@react-oauth/google";
function LogSign({ Setshowlogin }) {
    const { Settoast, SetUser, User } = useMyContext();
    const [Showwhat, Setshowwhat] = useState("Login");
    const [Inputs, Setinputs] = useState({
        Susername: "",
        Spassword: "",
        SEmail: "",
        Sconfirmpassword: "",
        Lpassword: "",
        Lemail: "",
    });
    // console.log(url);
    const Handelsignin = async () => {
        if (
            Inputs.Susername == "" ||
            Inputs.Spassword == "" ||
            Inputs.SEmail == ""
        ) {
            Settoast("Fields cant be empty");
            return;
        }
        if (Inputs.Susername.length < 4) {
            Settoast("Username can't be that short");
            return;
        }
        if (Inputs.Susername.length > 16) {
            Settoast("Username can't be that long");
            return;
        }
        if (Inputs.Spassword.length < 6) {
            Settoast("Password can't be that short");
            return;
        }
        if (Inputs.Spassword != Inputs.Sconfirmpassword) {
            Settoast("Password is not matching confirm Password");
            return;
        }
        if (!Inputs.SEmail.includes("@gmail.com")) {
            Settoast("Please check your email once and try again");
            return;
        }
        const SendSigninreq = await fetch(`${url}/api/signup`, {
            method: "POST",
            headers: { "Content-Type": "Application/json" },
            credentials: "include",
            body: JSON.stringify({
                username: Inputs.Susername,
                password: Inputs.Spassword,
                email: Inputs.SEmail,
            }),
        });
        const db = await SendSigninreq.json();
        if (SendSigninreq.ok) {
            Settoast(db.Goodmessage);
            SetUser({ ...User, username: db.username });
            Setshowlogin(false);
        }
    };
    const HandelLogin = async () => {
        // console.log({ email: Inputs.Lemail, password: Inputs.Lpassword });

        try {
            const res = await fetch(`${url}/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: Inputs.Lemail,
                    password: Inputs.Lpassword,
                }),
                credentials: "include",
            });
            const db = await res.json();
            if (res.ok) {
                Settoast(db.Goodmessage);
                SetUser({ ...User, username: db.username });
                if (db.telegram?.length > 0) {
                    SetUser({ ...User, username: db.username, telegram: true });
                }
            } else {
                Settoast(db.Errmessage);
            }
        } catch (error) {
            console.log(error);
        } finally {
            Setshowlogin(false);
        }
    };
    const login = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            console.log(typeof tokenResponse, tokenResponse);
            try {
                const logingoole = await fetch(`${url}/api/gogglelogin`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        access_token: tokenResponse.access_token,
                    }),
                    credentials: "include",
                });
                const data = await logingoole.json();
                if (!logingoole.ok) {
                    Settoast(data.Errmessage);
                    return;
                }
                SetUser({
                    ...User,
                    username: data.username,
                    telegram: data.telegram?.length > 0 ? true : false,
                });
                Settoast(data.Goodmessage);
                Setshowlogin(false);
            } catch (error) {
                console.log(error);
            }
        },
        onError: (e) => console.log(e),
        onNonOAuthError: (e) => console.log(e.message),
    });
    return (
        <div className="LogMainDiv">
            <div className="LogsignSections">
                <Button
                    onClick={() => {
                        Setshowwhat("Login");
                    }}
                    className={` LogBtns ${Showwhat == "Login" ? "Active" : ""}`}
                >
                    Login
                </Button>
                <Button
                    onClick={() => {
                        Setshowwhat("Signup");
                    }}
                    className={` LogBtns ${Showwhat == "Signup" ? "Active" : ""}`}
                >
                    Signup
                </Button>
            </div>
            <div className={`Grid ${Showwhat != "Signup" ? "dontshow" : ""}`}>
                <div className={`LogInfoDiv`}>
                    <div className="labelInput">
                        <label htmlFor="Email">Email </label>
                        <input
                            type="text"
                            className="LogInput"
                            value={Inputs.SEmail}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    SEmail: e.target.value,
                                }))
                            }
                        />
                    </div>
                    <div className="labelInput">
                        <label htmlFor="Email">Username </label>
                        <input
                            type="text"
                            className="LogInput"
                            value={Inputs.Susername}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    Susername: e.target.value,
                                }))
                            }
                        />
                    </div>
                    <div className="labelInput">
                        <label htmlFor="Email">Password </label>
                        <input
                            type="password"
                            className="LogInput"
                            value={Inputs.Spassword}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    Spassword: e.target.value,
                                }))
                            }
                        />
                    </div>
                    <div className="labelInput">
                        <label htmlFor="Email">Confirm Password </label>
                        <input
                            type="password"
                            className="LogInput"
                            value={Inputs.Sconfirmpassword}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    Sconfirmpassword: e.target.value,
                                }))
                            }
                        />
                    </div>
                </div>
            </div>
            <div className={`Grid ${Showwhat != "Login" ? "dontshow" : ""}`}>
                <div className="LogInfoDiv">
                    <div className="labelInput">
                        <label htmlFor="Email">Email </label>
                        <input
                            type="text"
                            className="LogInput"
                            value={Inputs.Lemail}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    Lemail: e.target.value,
                                }))
                            }
                        />
                    </div>

                    <div className="labelInput">
                        <label htmlFor="Email">Password </label>
                        <input
                            type="password"
                            className="LogInput"
                            value={Inputs.Lpassword}
                            onChange={(e) =>
                                Setinputs((prev) => ({
                                    ...prev,
                                    Lpassword: e.target.value,
                                }))
                            }
                        />
                    </div>
                </div>
            </div>

            <Button
                onClick={() => {
                    if (Showwhat == "Signup") {
                        Handelsignin();
                    } else {
                        HandelLogin();
                    }
                }}
            >
                {Showwhat}
            </Button>
            <Button
                onClick={() => {
                    login();
                }}
                className={"Logingoogle"}
            >
                <img src="google.png" className="googleicon" alt="" />
                Google Login
            </Button>
            <div
                className="BacktoHome"
                onClick={() => {
                    Setshowlogin(false);
                }}
            >
                x
            </div>
        </div>
    );
}

export default LogSign;
