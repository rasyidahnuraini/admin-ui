
import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Icon from "../Elements/Icon";
import { NavLink } from "react-router-dom";

function MainLayout(props) {
  const { children } = props;

  const menu = [
    { id: 1, name: "Overview", icon: <Icon.Overview />, link: "/" },
    { id: 2, name: "Balances", icon: <Icon.Balance />, link: "/balance" },
    { id: 3, name: "Transaction", icon: <Icon.Transaction />, link: "/transaction" },
    { id: 4, name: "Bills", icon: <Icon.Bill />, link: "/bill" },
    { id: 5, name: "Expenses", icon: <Icon.Expense />, link: "/expense" },
    { id: 6, name: "Goals", icon: <Icon.Goal />, link: "/goal" },
    { id: 7, name: "Settings", icon: <Icon.Setting />, link: "/setting" },
  ];

  return (
    <div className="flex min-h-screen w-full">
      {/* Sidebar */}
      <aside className="bg-defaultBlack w-20 lg:w-64 shrink-0 text-special-bg2 flex flex-col justify-between px-3 lg:px-7 py-8 lg:py-12">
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
          <div className="flex items-center bg-special-bg3 text-white px-3 lg:px-4 py-3 rounded-md">
            <div className="mx-auto lg:mx-0 shrink-0">
              <Icon.Logout />
            </div>

            <div className="ms-3 hidden lg:block">
              Logout
            </div>
          </div>

          <div className="border my-6 lg:my-10 border-b-special-bg"></div>

          <div className="flex items-center justify-between">
            <div className="text-white mx-auto lg:mx-0">
              Avatar
            </div>

            <div className="hidden lg:block text-white">
              Username
              <br />
              View Profile
            </div>

            <div className="hidden lg:block">
              <Icon.Detail size={15} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="bg-special-mainBg flex-1 min-w-0 flex flex-col">
        <header className="border-b border-gray-05 px-4 sm:px-6 py-5 lg:py-7 flex justify-between items-center gap-3">
          <div className="flex items-center min-w-0">
            <div className="font-bold text-lg sm:text-2xl me-2 sm:me-6 whitespace-nowrap">
              Username
            </div>

            <div className="text-gray-03 hidden sm:flex items-center whitespace-nowrap">
              <Icon.ChevronRight size={20} />
              <span>May 19, 2023</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <NotificationsIcon className="text-gray-01" />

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
