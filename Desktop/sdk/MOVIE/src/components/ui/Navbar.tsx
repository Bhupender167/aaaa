import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";

import logo from "../../assets/ChatGPT_Image_Jan_12__2026__06_44_47_AM-removebg-preview.png";

import { Input } from "../../components/ui/input";
import Genre from "./Genre";
import { SearchResultContext } from "../../context/searchResultContext";

import {
  useClerk,
  useUser,
  UserButton,
} from "@clerk/react";

/* Nav Item */
const NavItem = ({
  to = "#",
  children,
  onClick,
}: any) => (
  <Link
    to={to}
    onClick={onClick}
    className="
      relative block
      text-sm md:text-base
      font-medium
      text-gray-300
      transition-all duration-300

      hover:text-white
      hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]

      after:absolute
      after:left-0
      after:-bottom-1
      after:h-[2px]
      after:w-0
      after:rounded-full
      after:bg-gradient-to-r
      after:from-red-500
      after:to-red-700
      after:transition-all
      after:duration-300

      hover:after:w-full
    "
  >
    {children}
  </Link>
);

const Navbar = () => {
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);

  const { searchText, setSearchText }: {
    searchText: string;
    setSearchText: React.Dispatch<
      React.SetStateAction<string>
    >;
  } = useContext(SearchResultContext);

  const navigate = useNavigate();

  const { user, isSignedIn }: {
    user: any;
    isSignedIn: boolean;
  } = useUser();

  const {
    openSignIn,
    openSignUp,
  }: {
    openSignIn: () => void;
    openSignUp: () => void;
  } = useClerk();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setSearchText(value);

    if (value.length === 0) {
      navigate("/movies");
    } else {
      navigate(`/search/${value}`);
    }
  };

  return (
    <>
      {/* Navbar */}
      <header
        className="
          sticky top-0 z-50 w-full

          bg-[#070707]/90
          backdrop-blur-2xl

          border-b border-white/10

          shadow-[0_8px_40px_rgba(0,0,0,0.7)]

          before:absolute
          before:inset-0
          before:bg-[linear-gradient(to_right,rgba(255,0,0,0.05),transparent,rgba(255,255,255,0.02))]
          before:pointer-events-none
        "
      >
        <div
          className="
            flex items-center justify-between
            px-4 sm:px-6 md:px-12 py-3
            relative z-10
          "
        >

          {/* Logo */}
          <img
            src={logo}
            alt="logo"
            className="
              h-8 sm:h-10 md:h-12
              cursor-pointer

              transition-all duration-500

              hover:scale-105
              hover:drop-shadow-[0_0_18px_rgba(255,0,0,0.55)]
            "
            onClick={() => navigate("/")}
          />

          {/* Right Side */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Search */}
            <div
              className={`
                hidden md:flex items-center gap-2

                rounded-full px-4 py-2

                border border-white/10

                transition-all duration-300

                backdrop-blur-xl

                ${
                  focused
                    ? `
                      bg-white/10
                      ring-1 ring-red-500/70
                      shadow-[0_0_25px_rgba(239,68,68,0.35)]
                    `
                    : `
                      bg-white/5
                      hover:bg-white/10
                    `
                }
              `}
            >
              <Search
                size={16}
                className="
                  text-gray-300
                "
              />

              <Input
                type="text"
                value={searchText}
                onChange={handleChange}
                placeholder="Search movies..."
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                className="
                  bg-transparent border-none

                  text-white
                  placeholder:text-gray-400

                  focus-visible:ring-0
                  focus-visible:ring-offset-0

                  w-24 lg:w-44

                  transition-all
                  text-sm
                "
              />
            </div>

            {/* Desktop Menu */}
            <nav
              className="
                hidden lg:flex
                items-center gap-7
              "
            >
              <NavItem>
                <Genre />
              </NavItem>

              <NavItem to="/movies">
                Movies
              </NavItem>

              <NavItem to="/tvshows">
                TV Shows
              </NavItem>

              <NavItem to="/latest">
                New
              </NavItem>

              {/* Auth */}
              {!isSignedIn ? (
                <>
                  {/* Signup */}
                  <button
                    onClick={() => {
                      openSignUp();
                    }}
                    className="
                      bg-white
                      text-black

                      px-4 py-2
                      text-sm
                      font-semibold

                      rounded-lg

                      transition-all duration-300

                      hover:bg-gray-200
                      hover:scale-105

                      shadow-lg
                    "
                  >
                    SignUp
                  </button>

                  {/* Login */}
                  <button
                    onClick={() => {
                      openSignIn();
                    }}
                    className="
                      bg-gradient-to-r
                      from-red-600
                      to-red-700

                      text-white

                      px-4 py-2
                      text-sm
                      font-semibold

                      rounded-lg

                      transition-all duration-300

                      hover:scale-105
                      hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]

                      border border-red-500/40
                    "
                  >
                    Login
                  </button>
                </>
              ) : (
                <div
                  className="
                    flex items-center gap-3

                    px-3 py-2

                    rounded-2xl

                    bg-white/5
                    backdrop-blur-xl

                    border border-white/10

                    shadow-[0_0_25px_rgba(255,255,255,0.04)]

                    hover:bg-white/10

                    transition-all duration-300
                  "
                >
                  <div className="scale-95">
                    <UserButton />
                  </div>

                  <div className="flex flex-col leading-tight">
                    <span
                      className="
                        text-xs text-gray-400
                      "
                    >
                      Welcome
                    </span>

                    <span
                      className="
                        text-sm font-semibold
                        text-white
                      "
                    >
                      {user?.firstName}
                    </span>
                  </div>
                </div>
              )}
            </nav>

            {/* Mobile Menu */}
            <button
              onClick={() => setOpen(true)}
              className="
                lg:hidden

                p-2 rounded-xl

                bg-white/5
                backdrop-blur-xl

                border border-white/10

                text-white

                hover:bg-white/10

                transition-all duration-300
              "
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {open && (
        <div
          className="
            fixed inset-0
            bg-black/70
            z-40
            backdrop-blur-sm
          "
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <aside
        className={`
          fixed top-0 right-0 h-full

          w-[80%] sm:w-[60%] max-w-sm

          bg-[#070707]/95
          backdrop-blur-2xl

          border-l border-white/10

          z-50

          transform transition-transform duration-300 ease-out

          shadow-[0_0_40px_rgba(0,0,0,0.7)]

          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* Header */}
        <div
          className="
            flex items-center justify-between

            px-5 py-4

            border-b border-white/10
          "
        >
          <span
            className="
              text-lg font-semibold text-white
            "
          >
            Menu
          </span>

          <button
            onClick={() => setOpen(false)}
            className="
              p-2 rounded-lg

              text-white

              hover:bg-white/10

              transition-all
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-6 space-y-6">

          <NavItem
            to="/"
            onClick={() => setOpen(false)}
          >
            <Genre />
          </NavItem>

          <NavItem
            to="/movies"
            onClick={() => setOpen(false)}
          >
            Movies
          </NavItem>

          <NavItem
            to="/tvshows"
            onClick={() => setOpen(false)}
          >
            TV Shows
          </NavItem>

          <NavItem
            to="/latest"
            onClick={() => setOpen(false)}
          >
            New & Popular
          </NavItem>

          {/* Mobile Search */}
          <div
            className="
              flex items-center gap-2

              rounded-full
              px-4 py-3

              bg-white/5
              border border-white/10

              backdrop-blur-xl
            "
          >
            <Search
              size={16}
              className="text-gray-400"
            />

            <Input
              type="text"
              value={searchText}
              onChange={handleChange}
              placeholder="Search..."
              className="
                bg-transparent border-none

                text-white
                placeholder:text-gray-400

                focus-visible:ring-0
              "
            />
          </div>

          {/* Auth */}
          {!isSignedIn ? (
            <>
              {/* Signup */}
              <button
                onClick={() => {
                  setOpen(false);
                  openSignUp();
                }}
                className="
                  block w-full text-center

                  bg-white
                  text-black

                  font-semibold

                  px-5 py-3

                  rounded-xl

                  hover:bg-gray-200

                  transition-all duration-300
                "
              >
                SignUp
              </button>

              {/* Login */}
              <button
                onClick={() => {
                  setOpen(false);
                  openSignIn();
                }}
                className="
                  block w-full text-center

                  bg-gradient-to-r
                  from-red-600
                  to-red-700

                  text-white
                  font-semibold

                  px-5 py-3

                  rounded-xl

                  border border-red-500/30

                  hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]

                  transition-all duration-300
                "
              >
                Login
              </button>
            </>
          ) : (
            <div
              className="
                flex items-center gap-3

                px-4 py-3

                rounded-2xl

                bg-white/5
                backdrop-blur-xl

                border border-white/10

                hover:bg-white/10

                transition-all duration-300
              "
            >
              <div className="scale-95">
                <UserButton />
              </div>

              <div className="flex flex-col leading-tight">
                <span className="text-xs text-gray-400">
                  Welcome
                </span>

                <span
                  className="
                    text-sm font-semibold text-white
                  "
                >
                  {user?.firstName}
                </span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;