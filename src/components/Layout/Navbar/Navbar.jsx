import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

export default function AppNavbar() {
  const { token, setToken, userData } = useContext(AuthContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  }

  return (
    <Navbar>
      <NavbarBrand as={Link} to="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          DoDz
        </span>
      </NavbarBrand>

      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label=
            { userData ? ( <Avatar
              alt="User settings" img = {userData.photo} rounded /> )
              :
              ( <Avatar alt="User settings" img= {userData?.photo ? userData.photo : "https://flowbite.com/docs/images/people/profile-picture-5.jpg"}
              rounded
            />
            )
          }
        >
          {token ? (
            <>
              <DropdownHeader>
                <span className="block text-sm">{userData.name}</span>
                <span className="block truncate text-sm font-medium">
                {userData.email}
                </span>
              </DropdownHeader>
              <DropdownItem as={Link} to="/profile">
                Profile
              </DropdownItem>
              <DropdownDivider />
              <DropdownItem as="button" onClick={logout}>
                Sign out
              </DropdownItem>
            </>
          ) : (
            <>
              <DropdownItem as={Link} to="/login">
                Login
              </DropdownItem>
              <DropdownItem as={Link} to="/register">
                Register
              </DropdownItem>
            </>
          )}
        </Dropdown>

        {token && <NavbarToggle />}
      </div>

      {token && (
        <NavbarCollapse>
          <NavbarLink as={NavLink} to="/" end>
            Home
          </NavbarLink>
          <NavbarLink as={NavLink} to="/posts">
            Posts
          </NavbarLink>
        </NavbarCollapse>
      )}
    </Navbar>
  );
}
