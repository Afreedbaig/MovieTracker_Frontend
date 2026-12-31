import { useEffect, useState } from "react";
import "../styles/Hero.css";
import Button from "./Button";
import { useMyContext } from "../Context";
import { url } from "../url";
import helper from "../helper";
function Hero() {
    const { User, SetUser, Settoast } = useMyContext();
    const [Loading, Setloading] = useState(false);
    const [Citymovies, Setcitymovies] = useState([]);
    const GetAllmovies = async () => {
        Setloading(true);
        try {
            const withparams = new URL(url + "/api/Movies");
            withparams.searchParams.set("city", User.city);
            const res = await fetch(withparams, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const db = await res.json();
            console.log(User, db, User.username?.length);
            if (User.username?.length > 0) {
                const alert = await helper(
                    `${url}/api/alerts`,
                    {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                    },
                    { SetUser, Settoast },
                );
                console.log(alert);
                if (alert != null && alert.records?.length > 0) {
                    const setofalerts = new Set(
                        alert.records.map((a) =>
                            JSON.stringify({
                                movie: a.movie_url,
                                city: a.city,
                            }),
                        ),
                    );
                    const newupcomming = db.upcomming.filter(
                        (a) =>
                            !setofalerts.has(
                                JSON.stringify({
                                    movie: a.movie,
                                    city: a.city,
                                }),
                            ),
                    );
                    const newlive = db.live.filter(
                        (a) =>
                            !setofalerts.has(
                                JSON.stringify({
                                    movie: a.movie,
                                    city: a.city,
                                }),
                            ),
                    );
                    const sendalerts = [...db.upcomming, ...db.live].filter(
                        (a) =>
                            setofalerts.has(
                                JSON.stringify({
                                    movie: a.movie,
                                    city: a.city,
                                }),
                            ),
                    );
                    console.log({
                        upcomming: newupcomming,
                        live: newlive,
                        alerts: sendalerts,
                    });
                    Setcitymovies({
                        upcomming: newupcomming,
                        live: newlive,
                        alerts: sendalerts,
                    });
                } else {
                    Setcitymovies(db);
                }
            } else {
                Setcitymovies(db);
            }
        } catch (error) {
            console.log(error);
        } finally {
            Setloading(false);
        }
    };
    useEffect(() => {
        GetAllmovies();
    }, [User]);
    const [Searchval, Setsearchval] = useState("");
    const [Searchres, Setsearchres] = useState(false);
    useEffect(() => {
        if (Searchval == "") Setsearchres(false);
    }, [Searchval]);
    const [Selectedview, Setselectedview] = useState("upcomming");
    const SetReminder = async (a, i) => {
        if (User.telegram != true) {
            Settoast("connect telegram to set reminders!!!");
            return;
        }
        // Setloading(true);
        try {
            await helper(
                `${url}/api/setAlert`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        url: a.movie,
                        city: a.city,
                    }),
                    credentials: "include",
                },
                { SetUser, Settoast },
            );
        } catch (error) {
            console.log(error);
            Settoast(
                "There was an error while processing the Alert, try again",
            );
        } finally {
            // Setloading(false);
            Setsettingreminder("");
            Setcitymovies((prev) => {
                const prevv = { ...prev };

                if (a.status) {
                    prevv.live.splice(i, 1);
                } else {
                    prevv.upcomming.splice(i, 1);
                }
                if (prevv.alerts == undefined) {
                    prevv.alerts = [a];
                } else {
                    prevv.alerts = [...prevv.alerts, a];
                }
                return prevv;
            });
        }
    };
    const Handeldelete = async (a, i) => {
        SetDeletingAlert(a.id);
        try {
            await helper(
                `${url}/api/deleteAlert`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        city: a.city,
                        movie_url: a.movie,
                    }),
                },
                { SetUser, Settoast },
            );
        } catch (error) {
            Settoast("Server Error");
        } finally {
            // SetUser({ ...User });
            Setcitymovies((prev) => {
                const prevv = { ...prev };
                if (a.status == false) {
                    prevv.upcomming.push(a);
                } else {
                    prevv.live.push(a);
                }
                prevv.alerts.splice(i, 1);
                return prevv;
            });
            if (Citymovies.alerts.length == 1) Setselectedview("upcomming");
            SetDeletingAlert("");
        }
    };
    const [DeletingAlert, SetDeletingAlert] = useState("");
    const [Settingreminder, Setsettingreminder] = useState("");
    return (
        <div className="Hero">
            <div className="onlyonmobile Navigations">
                <div className="UandL">
                    <Button
                        onClick={() => Setselectedview("upcomming")}
                        className={`${Selectedview == "upcomming" ? "selectedview" : "hehe"}`}
                    >
                        Upcomming
                    </Button>
                    <Button
                        onClick={() => Setselectedview("released")}
                        className={`${Selectedview == "released" ? "selectedview" : "hehe"}`}
                    >
                        Live
                    </Button>
                </div>
                {User.telegram &&
                    Citymovies.alerts != undefined &&
                    Citymovies.alerts?.length != 0 &&
                    User.username != undefined && (
                        <Button
                            onClick={() => Setselectedview("alerts")}
                            className={`${Selectedview == "alerts" ? "selectedview" : "hehe"} `}
                        >
                            Alerts
                        </Button>
                    )}
            </div>
            <div className="onlyonmobile Searchsection">
                <input
                    type="text"
                    className="MovieSearch"
                    value={Searchval}
                    onChange={(e) => Setsearchval(e.target.value)}
                />
                <Button
                    className="SearchBtn"
                    onClick={() => {
                        if (Searchval != "") {
                            Setsearchres(true);
                        }
                    }}
                >
                    Search
                </Button>
                {Searchval != "" && (
                    <Button
                        className="Clearbtnmob"
                        onClick={() => Setsearchval("")}
                    >
                        clear
                    </Button>
                )}
            </div>
            <div
                className={
                    "Leftsection " +
                    `${Selectedview != "upcomming" && Selectedview != "released" ? "onlyonpc" : ""}`
                }
            >
                <div className="Searchsection onlyonpc">
                    <input
                        type="text"
                        className="MovieSearch"
                        value={Searchval}
                        onChange={(e) => Setsearchval(e.target.value)}
                        placeholder="Search movies..."
                    />
                    <Button
                        className="SearchBtn"
                        onClick={() => {
                            if (Searchval != "") {
                                Setsearchres(true);
                            }
                        }}
                    >
                        Search
                    </Button>
                    <Button
                        className={"Clearbtn"}
                        onClick={() => Setsearchval("")}
                    >
                        clear
                    </Button>
                </div>
                {(Searchres || Searchval != "") && (
                    <div className="SearchResContainer">
                        {[...Citymovies?.live, ...Citymovies?.upcomming].map(
                            (a) => {
                                if (
                                    a.title
                                        .toLowerCase()
                                        .startsWith(Searchval.toLowerCase())
                                ) {
                                    return (
                                        <div
                                            key={a.id}
                                            className="GridMovieCard"
                                        >
                                            <img
                                                src={a.poster_url}
                                                alt=""
                                                className="Movieicon"
                                            />
                                            <div className="CardTextHolder">
                                                <p className="MovieTitle">
                                                    {a.title}
                                                </p>
                                                <p className="Releasedate">
                                                    {a.release_date}
                                                </p>
                                            </div>
                                            {a.status == true && (
                                                <Button
                                                    onClick={() => {
                                                        window.open(
                                                            a.movie,
                                                            "_blank",
                                                        );
                                                    }}
                                                    className="Reminderbutton district"
                                                >
                                                    Book Now
                                                </Button>
                                            )}
                                            {a.status != true && (
                                                <Button
                                                    onClick={() => {
                                                        SetReminder(a);
                                                    }}
                                                    className="Reminderbutton "
                                                >
                                                    Remind me
                                                </Button>
                                            )}
                                        </div>
                                    );
                                }
                            },
                        )}
                    </div>
                )}
                {!Searchres && Searchval == "" && (
                    <div
                        className={
                            "Upcommingsection " +
                            ` ${Selectedview != "upcomming" ? " onlyonpc" : ""}`
                        }
                    >
                        <h2>Upcoming Movies</h2>
                        <div className="Upcommingcontainer">
                            {Citymovies.upcomming?.map((a, i) => (
                                <div key={a.id} className="MovieCard">
                                    <img
                                        src={a.poster_url}
                                        alt=""
                                        className="Movieicon"
                                    />
                                    <div className="CardTextHolder">
                                        <p className="MovieTitle">{a.title}</p>
                                        <p className="Releasedate">
                                            {a.release_date}
                                        </p>
                                    </div>
                                    <Button
                                        className="Reminderbutton"
                                        disabled={Settingreminder != ""}
                                        onClick={() => {
                                            Setsettingreminder(a.id);
                                            SetReminder(a, i);
                                        }}
                                    >
                                        {Settingreminder == a.id
                                            ? "processing.."
                                            : "Set Reminder"}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {!Searchres && Searchval == "" && (
                    <div
                        className={
                            "Livesection " +
                            ` ${Selectedview != "released" ? " onlyonpc" : ""}`
                        }
                    >
                        <h2>Released Movies</h2>
                        <div className="Livecontainer">
                            {Citymovies.live?.map((a) => (
                                <div key={a.id} className="MovieCard">
                                    <img
                                        src={a.poster_url}
                                        alt=""
                                        className="Movieicon"
                                    />
                                    <div className="CardTextHolder">
                                        <p className="MovieTitle">{a.title}</p>
                                        <p className="Releasedate">
                                            {a.release_date}
                                        </p>
                                    </div>
                                    <Button
                                        onClick={() => {
                                            window.open(a.movie, "_blank");
                                        }}
                                        className="Reminderbutton district"
                                    >
                                        Book Now
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            {User.telegram &&
                Citymovies.alerts != undefined &&
                Citymovies.alerts?.length != 0 && (
                    <div
                        className={
                            "Rightsection " +
                            ` ${Selectedview != "alerts" ? " onlyonpc" : ""}`
                        }
                    >
                        <h2>You're Alerts</h2>
                        {Citymovies.alerts?.map((a, i) => (
                            <div className="AlertCard" key={a.id}>
                                <img
                                    src={a.poster_url}
                                    alt=""
                                    className="MovieiconinAlert"
                                />
                                <div className="AlertCardText">
                                    <p className="MovieTitle">{a.title}</p>
                                    <p className="Releasedate">
                                        {a.release_date}
                                    </p>
                                    <p className="Releasedate">{a.city}</p>
                                    <Button
                                        className="DeleteButton"
                                        disabled={DeletingAlert != ""}
                                        onClick={() => {
                                            Handeldelete(a, i);
                                            SetDeletingAlert(a.id);
                                        }}
                                    >
                                        {DeletingAlert == a.id
                                            ? "Deleting.."
                                            : "Delete"}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            {Loading && (
                <div className="Loader">
                    <img src="/loading.svg" alt="" className="LoaderImg" />
                </div>
            )}
        </div>
    );
}

export default Hero;
