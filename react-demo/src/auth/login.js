import React from 'react';
import { Button, Form, FormGroup, Label, Input, Container, Row, Col, Card, CardHeader, CardBody } from 'reactstrap';
import * as API_AUTH from './api/auth-api';
import { Link } from 'react-router-dom';

class Login extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            username: '',
            password: '',
            error: null
        };
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value });
    };

   handleSubmit = (event) => {
        event.preventDefault();
        const credentials = {
            username: this.state.username,
            password: this.state.password
        };

        API_AUTH.loginUser(credentials, (result, status, error) => {
            if (result !== null && status === 200) {
                console.log("Login successful:", result);

                // Save JWT + user info in sessionStorage
                sessionStorage.setItem("token", result.token);
                sessionStorage.setItem("username", result.username);
                sessionStorage.setItem("role", result.role);
                
                // Store userId if provided by backend
                if (result.userId) {
                    sessionStorage.setItem("userId", result.userId);
                }

                // Redirect all users to /home
                window.location.href = "/home";
            } else {
                console.error("Login failed:", error);
                this.setState({ error: "Invalid username or password" });
            }
        });
    };

    render() {
        const { username, password, error } = this.state;

        return (
            <Container style={{ marginTop: "100px" }}>
                <Row className="justify-content-center">
                    <Col md="6">
                        <Card>
                            <CardHeader className="text-center">
                                <h3><b>Login</b></h3>
                            </CardHeader>
                            <CardBody>
                                <Form onSubmit={this.handleSubmit}>
                                    <FormGroup>
                                        <Label for="username">Username</Label>
                                        <Input
                                            type="text"
                                            name="username"
                                            id="username"
                                            placeholder="Enter username"
                                            value={username}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="password">Password</Label>
                                        <Input
                                            type="password"
                                            name="password"
                                            id="password"
                                            placeholder="Enter password"
                                            value={password}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>
                                    {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                                    <div className="text-center">
                                        <Button color="primary" type="submit">Login</Button>
                                    </div>
                                </Form>
                                <hr />
                                <p className="text-center">
                                    Don't have an account?{" "}
                                    <Link to="/register" style={{ textDecoration: "none" }}>
                                        Register
                                    </Link>
                                </p>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default Login;
