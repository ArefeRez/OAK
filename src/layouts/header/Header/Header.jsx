import { HiOutlineSun } from "react-icons/hi";
import "./header.scss";
import { FiShoppingCart } from "react-icons/fi";
import { CgLogIn } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { useState } from "react";
import { BiMoon } from "react-icons/bi";
// import { BiMoon } from "react-icons/bi";
const Header = () => {
  const [DarkMode, setDarkMode] = useState(true);
  return (
    <div className="header">
      <div className="header1">
        <div className="header-title">
          <p>بلوط</p>
          <div className="search-box"></div>
          <CiSearch className="search-icon" />
          <input type="text" placeholder="جست‌وجو" />
        </div>
        <div className="header-icons">
          <button className="btn-login">
            <CgLogIn className="text-base" />
            ورود
          </button>

          <button className="icons" onClick={() => setDarkMode(!DarkMode)}>
            {DarkMode ? <HiOutlineSun /> : <BiMoon />}
          </button>
          <FiShoppingCart className="icons" />
        </div>
      </div>
      <div className="navbar">
        <ul>
          <li>ظروف و لوازم آشپزخانه</li>
          <li>وسایل تزئینی و دکوری</li>
          <li>جعبه‌ها و محفظه‌ها</li>
          <li>آثار هنری و کلکسیونی</li>
          <li>مبلمان کوچک و اجزای تزئینی</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
