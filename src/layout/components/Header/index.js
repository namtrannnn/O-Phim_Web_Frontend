import { Link, NavLink } from 'react-router-dom';
// import { useState, useRef, useEffect } from 'react';
import { CiBellOn, CiUser } from 'react-icons/ci';
import { RiArrowDropDownLine } from 'react-icons/ri';
import { IoLogOut } from 'react-icons/io5';

import { FaUser } from 'react-icons/fa';
import { useState } from 'react';

import logo from '../../../assets/Logo.png';
import config from '../../../config/index';
import Search from '../Search';
import AuthModalManager from '../../../pages/Auth/auth';

import CategoryDropdown from './CategoryDropdown';
import CategoryDropdownCountry from './CategoryDropdownCountry';
import { useAuth } from '../../../contexts/AuthContext';

function Header() {
    const { user, logout } = useAuth();

    // const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    // const dispatch = useDispatch();
    const [showUser, setShowUser] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showDropdownCountry, setShowDropdownCountry] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    const toggleDropdown = () => setShowUser(!showUser);
    return (
        <header className="bg-bg-header shadow fixed top-0 left-0 right-0 z-50">
            <div className="container-full px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-8">
                    <Link to={config.routes.home} className="flex items-center space-x-2">
                        <img src={logo} alt="" width="80px" height="80px" />
                        <div className="text-xl font-medium text-white hover:text-bg-sky transition-colors delay-0 ease-in-out">
                            MOVIE
                        </div>
                    </Link>
                    <nav className="flex items-center space-x-8 text-lg text-white font-medium">
                        <NavLink
                            style={({ isActive }) => ({
                                color: isActive ? ' ##228ee5' : '',
                            })}
                            to={config.routes.phim_goi}
                            className="hover:text-bg-sky transition-colors delay-0 ease-in-out"
                        >
                            Phim gói
                        </NavLink>
                        <NavLink
                            style={({ isActive }) => ({
                                color: isActive ? ' ##228ee5' : '',
                            })}
                            to={config.routes.phim_bo}
                            className="hover:text-bg-sky transition-colors delay-0 ease-in-out"
                        >
                            Phim bộ
                        </NavLink>
                        <NavLink
                            style={({ isActive }) => ({
                                color: isActive ? ' ##228ee5' : '',
                            })}
                            className="hover:text-bg-sky transition-colors delay-0 ease-in-out"
                            to={config.routes.phim_le}
                        >
                            Phim lẻ
                        </NavLink>

                        {/* Thể loại có dropdown */}
                        <div
                            className="relative"
                            onClick={() => {
                                setShowDropdown(!showDropdown);
                                setShowDropdownCountry(false);
                            }}
                        >
                            <NavLink className="hover:text-bg-sky flex items-center">
                                Thể loại <RiArrowDropDownLine />
                            </NavLink>
                            {showDropdown && <CategoryDropdown />}
                        </div>

                        {/* Country có dropdown */}
                        <div
                            className="relative"
                            onClick={() => {
                                setShowDropdownCountry(!showDropdownCountry);
                                setShowDropdown(false);
                            }}
                        >
                            <NavLink className="hover:text-bg-sky flex items-center">
                                Quốc gia <RiArrowDropDownLine />
                            </NavLink>
                            {showDropdownCountry && <CategoryDropdownCountry />}
                        </div>
                        {/* <NavLink
                            style={({ isActive }) => ({
                                color: isActive ? ' ##228ee5' : '',
                            })}
                        >
                            Trang Chủ
                        </NavLink>
                        <NavLink
                            style={({ isActive }) => ({
                                color: isActive ? ' ##228ee5' : '',
                            })}
                        >
                            Trang Chủ
                        </NavLink> */}
                    </nav>
                </div>
                <div className="flex items-center space-x-6 text-gray-700">
                    <CiBellOn className="text-white text-2xl cursor-pointer hover:text-bg-sky transition-colors delay-0 ease-in-out" />

                    <Link
                        to={config.routes.thanh_toan}
                        className="bg-orange-button text-white px-4 py-1.5 border-none rounded-md hover:brightness-110 transition-all duration-300 "
                    >
                        Đăng ký gói
                    </Link>
                    {/* <CiSearch className="text-white text-2xl cursor-pointer hover:text-bg-sky transition-colors delay-0 ease-in-out" /> */}
                    <Search />

                    <div className="p-4 relative text-white">
                        {user ? (
                            <div className="relative">
                                <button onClick={toggleDropdown}>
                                    <CiUser className="text-2xl cursor-pointer hover:text-[#fe592a]" />
                                </button>

                                {showUser && (
                                    <div className="absolute right-0 mt-2 w-36 bg-[#2d2d2d] rounded shadow-md z-50 font-semibold">
                                        <Link
                                            to={config.routes.tai_khoan}
                                            className="w-full flex items-center justify-center gap-2 py-2 border-b border-gray-600 text-sm hover:bg-gray-700"
                                        >
                                            <FaUser /> Tài khoản
                                        </Link>
                                        <button
                                            onClick={() => {
                                                logout();
                                                // showUser(false);
                                            }}
                                            className="w-full flex items-center justify-center gap-2 py-2 hover:bg-red-600 text-sm"
                                        >
                                            <IoLogOut className="text-[16px]" /> Đăng xuất
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div>
                                <button onClick={() => setShowLogin(true)}>
                                    <CiUser className="text-2xl cursor-pointer hover:text-[#fe592a]" />
                                </button>

                                <AuthModalManager showLogin={showLogin} setShowLogin={setShowLogin} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
