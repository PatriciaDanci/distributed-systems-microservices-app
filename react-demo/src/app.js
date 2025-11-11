import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import NavigationBar from './navigation-bar';
import Home from './home/home';
import PersonContainer from './person/person-container';
import DeviceContainer from './device/device-container';
import DeviceContainerUser from './device/device-container-user';
import PersonAccount from './person/person-account';
import ErrorPage from './commons/errorhandling/error-page';
import Login from './auth/login';
import Register from './auth/register';
import styles from './commons/styles/project-style.css';
import { isAuthenticated, getCurrentUser } from './auth/api/auth-helper';

class App extends React.Component {
    render() {
        const loggedIn = isAuthenticated();
        const user = getCurrentUser();

        return (
            <div className={styles.back}>
                <Router>
                    <div>
                        {loggedIn && <NavigationBar />}

                        <Switch>
                            <Route
                                exact
                                path="/"
                                render={() =>
                                    loggedIn ? <Redirect to="/home" /> : <Redirect to="/login" />
                                }
                            />

                            <Route exact path="/login" component={Login} />
                            <Route exact path="/register" component={Register} />

                            <Route
                                exact
                                path="/home"
                                render={() =>
                                    loggedIn ? <Home /> : <Redirect to="/login" />
                                }
                            />

                            <Route
                                exact
                                path="/person"
                                render={() =>
                                    loggedIn && user.role === "ADMIN"
                                        ? <PersonContainer />
                                        : <Redirect to="/home" />
                                }
                            />

                            <Route
                                exact
                                path="/devices"
                                render={() =>
                                    loggedIn && user.role === "ADMIN"
                                        ? <DeviceContainer />
                                        : <Redirect to="/home" />
                                }
                            />

                            <Route
                                exact
                                path="/mydevices"
                                render={() =>
                                    loggedIn && user.role === "USER"
                                        ? <DeviceContainerUser />
                                        : <Redirect to="/home" />
                                }
                            />

                            <Route
                                exact
                                path="/myaccount"
                                render={() =>
                                    loggedIn && user.role === "USER"
                                        ? <PersonAccount />
                                        : <Redirect to="/home" />
                                }
                            />

                            <Route exact path="/error" component={ErrorPage} />
                            <Route render={() => <ErrorPage />} />
                        </Switch>
                    </div>
                </Router>
            </div>
        );
    }
}

export default App;
