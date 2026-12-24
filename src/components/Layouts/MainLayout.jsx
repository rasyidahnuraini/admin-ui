
import React, { useContext, useState } from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Icon from "../Elements/Icon";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/themeContext";
import { AuthContext } from "../../context/authContext";
import { logoutService } from "../../services/authService";

function MainLayout(props) {
  const { children } = props;

  const themes = [
  { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
  { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
  { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
  { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
  { name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
];

  const { theme, setTheme } = useContext(ThemeContext);

  const menu = [
    { id: 1, name: "Overview", icon: <Icon.Overview />, link: "/" },
    { id: 2, name: "Balances", icon: <Icon.Balance />, link: "/balance" },
    { id: 3, name: "Transaction", icon: <Icon.Transaction />, link: "/transaction" },
    { id: 4, name: "Bills", icon: <Icon.Bill />, link: "/bill" },
    { id: 5, name: "Expenses", icon: <Icon.Expense />, link: "/expense" },
    { id: 6, name: "Goals", icon: <Icon.Goal />, link: "/goal" },
    { id: 7, name: "Settings", icon: <Icon.Setting />, link: "/setting" },
  ];

  const { user, logout } = useContext(AuthContext);

  	const handleLogout = async () => {
    try {
      await logoutService();
      logout(); 
    } catch (err) {
      console.error(err);
      if (err.status === 401) {
        logout();
      }
    }
  };

  return (
    <div className={`flex min-h-screen ${theme.name}`}>
      {/* Sidebar */}
      <nav className="bg-[#191919] sticky top-0 text-special-bg2 w-28 lg:w-72 2xl:w-96 min-h-screen px-7 py-12 flex flex-col justify-between">
        <div>
          <div className="mb-10 hidden lg:block">
            <Logo variant="secondary" />
          </div>

          <div className="mb-10 lg:hidden text-center font-bold text-white text-xl">
            F
          </div>

          <nav className="flex flex-col gap-1">
            {menu.map((item) => (
              <NavLink
                key={item.id}
                to={item.link}
                className={({ isActive }) =>
                  `flex items-center px-3 lg:px-4 py-3 rounded-md transition-all ${
                    isActive
                      ? "bg-primary text-white font-bold"
                      : "hover:bg-special-bg3 hover:text-white"
                  }`
                }
              >
                <div className="mx-auto lg:mx-0 shrink-0">
                  {item.icon}
                </div>

                <div className="ms-3 hidden lg:block whitespace-nowrap">
                  {item.name}
                </div>
              </NavLink>
            ))}
          </nav>
        </div>
        <div>
            Themes
            <div className="flex flex-col sm:flex-row gap-2 items-center">
              {themes.map((t) => (
                <div
                  key={t.name}
                  className={`${t.bgcolor} w-6 h-6 rounded-md cursor-pointer mb-2`}
                  onClick={() => setTheme(t)}
                ></div>
              ))}
            </div>
          </div>
        <div>
          <div onClick={handleLogout} className="cursor-pointer">
          <div className="flex items-center bg-special-bg3 text-white px-3 lg:px-4 py-3 rounded-md">
            <div className="mx-auto lg:mx-0 shrink-0 text-primary">
              <Icon.Logout />
            </div>
            <div className="ms-3 hidden lg:block">
              Logout
            </div>
          </div>
          </div>

          <div className="border my-6 lg:my-10 border-b-special-bg"></div>

          <div className="flex items-center justify-between">
            <div className="text-white mx-auto lg:mx-0">
              Avatar
            </div>

            <div className="hidden lg:block text-white">
              <div>{user.name}</div>
              <br />
              View Profile
            </div>

            <div className="hidden lg:block">
              <Icon.Detail size={15} />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="bg-special-mainBg flex-1 min-w-0 flex flex-col">
        <header className="border-b border-gray-05 px-4 sm:px-6 py-5 lg:py-7 flex justify-between items-center gap-3">
          <div className="flex items-center min-w-0">
            <div className="font-bold text-lg sm:text-2xl me-2 sm:me-6 whitespace-nowrap">
            {user.name}
            </div>

            <div className="text-gray-03 hidden sm:flex items-center whitespace-nowrap">
              <Icon.ChevronRight size={20} />
              <span>May 19, 2023</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <NotificationsIcon className="text-primary scale-110" />

            <div className="w-28 sm:w-40 lg:w-56">
              <Input
                backgroundColor="bg-white"
                border="border-white"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0 px-4 sm:px-6 py-5">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
