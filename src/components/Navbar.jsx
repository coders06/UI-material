import React from "react";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import "./navbar.css";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

function Navbar() {
    const { t } = useTranslation();

    const changeLang = (lang) => {
        i18n.changeLanguage(lang);
        localStorage.setItem("lang", lang);
    };

    return (
        <div className="navbar">
            <div className="logo">{t("title")}</div>

            <div className="links">
                <Link to="/" className="link">
                    {t("home")}
                </Link>

                <Link to="/books" className="link">
                    {t("books")}
                </Link>

                <Button variant="outlined">Outlined</Button>
            </div>

            <div className="langs">
                <button onClick={() => changeLang("uz")}>UZ</button>
                <button onClick={() => changeLang("en")}>EN</button>
                <button onClick={() => changeLang("ru")}>RU</button>
                <button onClick={() => changeLang("ar")}>AR</button>
                <button onClick={() => changeLang("tj")}>TJ</button>
                <button onClick={() => changeLang("tr")}>TR</button>
                <button onClick={() => changeLang("ko")}>KO</button>
                <button onClick={() => changeLang("es")}>ES</button>
                <button onClick={() => changeLang("hi")}>HI</button>
            </div>
        </div>
    );
}

export default Navbar;