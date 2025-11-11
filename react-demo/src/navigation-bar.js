import React from 'react';
import logo from './commons/images/devices-icon.png';
import {
    DropdownItem,
    DropdownMenu,
    DropdownToggle,
    Nav,
    Navbar,
    NavbarBrand,
    UncontrolledDropdown,
    Button
} from 'reactstrap';

import { isAuthenticated, getCurrentUser, logoutUser } from './auth/api/auth-helper';

const textStyle = {
    color: 'white',
    textDecoration: 'none',
};

const NavigationBar = () => {
    const loggedIn = isAuthenticated();
    const user = getCurrentUser();

    return (
        <div>
            <Navbar color="dark" dark expand="md" className="px-4">
                <NavbarBrand href="/">
                    <img
                        src={logo}
                        width="50"
                        height="35"
                        alt="App Logo"
                        style={{ marginRight: '10px' }}
                    />
                </NavbarBrand>

                {loggedIn && (
                    <>
                        <Nav className="mr-auto" navbar>
                            <UncontrolledDropdown nav inNavbar>
                                <DropdownToggle style={textStyle} nav caret>
                                    Menu
                                </DropdownToggle>
                                <DropdownMenu>
                                    {/* Admin-only section */}
                                    {user.role === "ADMIN" && (
                                        <>
                                        <DropdownItem href="/person">
                                            Persons
                                        </DropdownItem>
                                        <DropdownItem href="/devices">
                                            Devices
                                        </DropdownItem>
                                        </>
                                    )}

                                    {/* User-only section */}
                                    {user.role === "USER" && (
                                        <>
                                            <DropdownItem href="/mydevices">
                                                My Devices
                                            </DropdownItem>
                                            <DropdownItem href="/myaccount">
                                                My Account
                                            </DropdownItem>
                                        </>
                                    )}
                                </DropdownMenu>
                            </UncontrolledDropdown>
                        </Nav>

                        {/* Right-side info + logout */}
                        <Nav className="ml-auto" navbar>
                            <span style={{ color: 'white', marginRight: '15px', display: 'flex', alignItems: 'center' }}>
                                {user.role}: <b style={{ marginLeft: '5px' }}>{user.username}</b>
                            </span>
                            <Button color="danger" size="sm" onClick={logoutUser}>
                                Logout
                            </Button>
                        </Nav>
                    </>
                )}
            </Navbar>
        </div>
    );
};

export default NavigationBar;
