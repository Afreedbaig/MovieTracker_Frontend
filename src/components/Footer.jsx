import "../styles/Footer.css";
function Footer() {
    return (
        <div className="FooterMain">
            <div className="IconandText">
                <div className="onefooter">
                    <img
                        src="/Gemini_Generated_Image.png"
                        alt=""
                        className="FIcon"
                    />
                    <p className="FText">Affimon, The movie reminder</p>
                </div>
                <p className="ptext">
                    missing out on tickets to your favorite movie because they
                    sell out instantly? We've all been there. When that happens,
                    Affimon has your back. We remind you the exact moment
                    tickets drop, so you can book before they're gone!
                </p>
            </div>
            <div className="grayline"></div>
            <div>
                <div className="socialholder">
                    <img
                        src="/linkedin-app-icon.webp"
                        alt=""
                        className="socialimg"
                        onClick={() => {
                            window.open(
                                "https://www.linkedin.com/in/mogalafreedbaig/",
                                "_blank",
                            );
                        }}
                    />
                    <img
                        src="/Leetcode.png"
                        alt=""
                        className="socialimg"
                        onClick={() => {
                            window.open(
                                "https://leetcode.com/u/mafreedbaig/",
                                "_blank",
                            );
                        }}
                    />
                    <img
                        src="/Insta.jpeg"
                        alt=""
                        className="socialimg"
                        onClick={() => {
                            window.open(
                                "https://www.instagram.com/pinkmen100",
                                "_blank",
                            );
                        }}
                    />
                </div>
                <p className="last">by Mogal Afreed Baig</p>
            </div>
        </div>
    );
}

export default Footer;
