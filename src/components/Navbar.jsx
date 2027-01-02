import { useEffect, useState } from "react";
import "../styles/Navbar.css";
import Button from "./Button";
import { useMyContext } from "../Context";
import LogSign from "./LogSign";
import helper from "../helper.js";
import { url } from "../url.js";
function Navbar() {
    const { Settoast, User, cities, SetUser } = useMyContext();
    const [Loading, Setloading] = useState(false);
    const [showCities, setShowAllCities] = useState("Nodisplay");
    const [Cityinputvalue, Setcityinputvalue] = useState("");
    const [Showlogin, Setshowlogin] = useState(false);
    useEffect(() => {
        if (Showlogin) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [Showlogin]);
    const [Linkingtelegram, Setlinkingtelegram] = useState(false);
    const HandelTelegarmLink = async () => {
        if (User.username == undefined) {
            Settoast("login to connect telegram");
            return;
        }
        const data = await helper(
            `${url}/api/telegramtoken`,
            {
                methon: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            },
            { Settoast, User, SetUser },
        );
        const tele_url = `https://t.me/Appu19_bot?start=${data.token}`;
        window.open(tele_url, "_blank");
        Setlinkingtelegram(true);
    };

    useEffect(() => {
        if (!Linkingtelegram) return;
        let num = 0;
        const checker = async () => {
            num++;
            if (num >= 20) {
                Settoast("Link timed out try again...");
                Setlinkingtelegram(false);
            }
            const res = await helper(
                `${url}/api/checktelegram`,
                {
                    methon: "GET",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                },
                { Settoast, SetUser },
            );
            // console.log(res, num);
            if (res.Goodmessage != undefined) {
                SetUser({ ...User, telegram: true });
                Setlinkingtelegram(false);
            }
        };
        const repeat = setInterval(checker, 3000);

        const onVisible = () => {
            if (document.visibilityState == "visible") checker();
        };
        document.addEventListener("visibilitychange", onVisible);

        return () => {
            clearInterval(repeat);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, [Linkingtelegram]);
    const Unlinktelegram = async () => {
        Setloading(true);
        try {
            const res = await helper(
                `${url}/api/unlinktelegram`,
                {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                },
                { SetUser, Settoast },
            );
            if (res.Goodmessage != undefined) {
                SetUser({ ...User, telegram: false });
            }
        } catch (e) {
            console.log(e);
        } finally {
            Setloading(false);
            SetTB(false);
        }
    };
    const Handellogout = async () => {
        await fetch(`${url}/api/logout`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
        });
        SetUser(null);
        Settoast("Logged out successfully");
    };
    const [telegarm_cancle_box, SetTB] = useState(false);
    return (
        <div className="NavbarMain">
            {User.username == undefined && (
                <div className="Nologgedin">
                    <div className="NologinSelectcity">
                        <p className="NoLoggedInTitle ">
                            Affimon, The Movie Reminder Bot
                        </p>
                        <div
                            className=""
                            style={{
                                position: "relative",
                            }}
                        >
                            <Button
                                className="selectCity"
                                onClick={() => {
                                    setShowAllCities((prev) => {
                                        if (prev == "") return "Nodisplay";
                                        else {
                                            return "";
                                        }
                                    });
                                }}
                            >
                                <>
                                    <p>city :</p>
                                    <p>{User.city}</p>
                                    <img
                                        src="/drop.svg"
                                        alt=""
                                        className={`DropdownSvg ${
                                            showCities != "" ? "" : "rotateSvg"
                                        }`}
                                    />
                                </>
                            </Button>
                            <div className={`Listofcities ${showCities}`}>
                                <div className="Stickyinputholder">
                                    <input
                                        type="text"
                                        onChange={(e) => {
                                            Setcityinputvalue(e.target.value);
                                        }}
                                        value={Cityinputvalue}
                                        className="Citiessearchinput"
                                    />
                                </div>
                                {cities.map((a) => {
                                    if (
                                        a
                                            .toLowerCase()
                                            .startsWith(
                                                Cityinputvalue.toLowerCase(),
                                            )
                                    )
                                        return (
                                            <Button
                                                key={a}
                                                className="CityButton"
                                                onClick={() => {
                                                    SetUser({
                                                        ...User,
                                                        city: a,
                                                    });
                                                    setShowAllCities(
                                                        "Nodisplay",
                                                    );
                                                }}
                                            >
                                                {a}
                                            </Button>
                                        );
                                })}
                                {cities.filter((a) =>
                                    a
                                        .toLowerCase()
                                        .startsWith(
                                            Cityinputvalue.toLowerCase(),
                                        ),
                                ).length == 0 && (
                                    <Button>
                                        Seems Like we don't have your city Mail
                                        us
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                    <Button
                        onClick={() => {
                            Setshowlogin(true);
                        }}
                    >
                        Login
                    </Button>
                </div>
            )}
            {User.username != undefined && (
                <>
                    <div className="NavBarLeft">
                        <p className="HiUser onlyonpc">Hi, {User.username}</p>
                        <div
                            className=""
                            style={{
                                position: "relative",
                            }}
                        >
                            <div
                                className="selectCity"
                                onClick={() => {
                                    setShowAllCities((prev) => {
                                        if (prev == "") return "Nodisplay";
                                        else {
                                            return "";
                                        }
                                    });
                                }}
                            >
                                <p>City:</p>
                                <p style={{ textTransform: "capitalize" }}>
                                    {User.city}
                                </p>
                                <img
                                    src="/caret-down-white-icon.png"
                                    alt=""
                                    className={`DropdownSvg ${
                                        showCities != "" ? "" : "rotateSvg"
                                    }`}
                                />
                            </div>
                            <div className={`Listofcities ${showCities}`}>
                                <div className="Stickyinputholder">
                                    <input
                                        type="text"
                                        onChange={(e) => {
                                            Setcityinputvalue(e.target.value);
                                        }}
                                        value={Cityinputvalue}
                                        className="Citiessearchinput"
                                    />
                                </div>
                                {cities.map((a) => {
                                    if (
                                        a
                                            .toLowerCase()
                                            .startsWith(
                                                Cityinputvalue.toLowerCase(),
                                            )
                                    )
                                        return (
                                            <Button
                                                key={a}
                                                className="CityButton"
                                                onClick={() => {
                                                    SetUser({
                                                        ...User,
                                                        city: a,
                                                    });
                                                    setShowAllCities(
                                                        "Nodisplay",
                                                    );
                                                }}
                                            >
                                                {a}
                                            </Button>
                                        );
                                })}
                                {cities.filter((a) =>
                                    a
                                        .toLowerCase()
                                        .startsWith(
                                            Cityinputvalue.toLowerCase(),
                                        ),
                                ).length == 0 && (
                                    <Button>
                                        Seems Like we don't have your city Mail
                                        us
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="NavbarRight">
                        {User.telegram == true ? (
                            <Button
                                className="Unlink"
                                onClick={() => {
                                    SetTB(true);
                                }}
                            >
                                UnLink Telegarm
                            </Button>
                        ) : (
                            <Button
                                className="Linkutelegram"
                                onClick={HandelTelegarmLink}
                                disabled={Linkingtelegram}
                            >
                                {Linkingtelegram
                                    ? "Waiting..."
                                    : "Link Telegram"}
                            </Button>
                        )}

                        <Button className="LogoutBtn" onClick={Handellogout}>
                            Logout
                        </Button>
                    </div>
                </>
            )}
            {Loading && (
                <div className="Loader">
                    <img src="/loading.svg" alt="" className="LoaderImg" />
                </div>
            )}
            {Showlogin && (
                <div className="Loginn">
                    <LogSign Setshowlogin={Setshowlogin} />
                </div>
            )}
            {telegarm_cancle_box && (
                <div className="TelegramUnlinkconfirmation">
                    <div className="Unlinktelegrambox">
                        <p className="wishtounlink">
                            You want to unlink your telegram?
                        </p>
                        <p>
                            you will stop getting your alerts in telegram if you
                            unlink you telegram
                        </p>
                        <div className="unlinkbtns">
                            <Button
                                className="cancle"
                                onClick={() => SetTB(false)}
                            >
                                Cancle
                            </Button>
                            <Button
                                className={"confirm"}
                                onClick={Unlinktelegram}
                            >
                                Confirm
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;
