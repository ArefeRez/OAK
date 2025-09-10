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
      <div className="header-title">
        <p>بلوط</p>
        <div className="search-box"></div>
         <CiSearch className="search-icon"/>
        <input type="text" placeholder="جست‌وجو" />
      </div>
      <div className="header-icons">
        <button className="btn-login">
            <CgLogIn className="text-base"/>
            ورود 
        </button>
        
        <button onClick={() => setDarkMode(!DarkMode)}>{DarkMode ? <HiOutlineSun /> : <BiMoon /> }</button>
        <FiShoppingCart />
      </div>
    </div>
  );
};

export default Header;
