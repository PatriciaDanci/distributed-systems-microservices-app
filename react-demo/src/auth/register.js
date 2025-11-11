import React from 'react';
import { Button, Form, FormGroup, Label, Input, Container, Row, Col, Card, CardHeader, CardBody } from 'reactstrap';
import * as API_AUTH from './api/auth-api';

class Register extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            username: '',
            password: '',
            confirmPassword: '',
            name: '',
            address: '',
            age: '',
            error: null,
            success: null
        };
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const { username, password, confirmPassword, name, address, age } = this.state;

        if (password !== confirmPassword) {
            this.setState({ error: "Passwords do not match", success: null });
            return;
        }

        const userData = { username, password, name, address, age: parseInt(age) };

        API_AUTH.registerUser(userData, (result, status, error) => {
            if (result !== null && (status === 200 || status === 201)) {
                console.log("Registration successful:", result);
                this.setState({
                    success: "Account created successfully! You can now log in.",
                    error: null
                });
                setTimeout(() => window.location.href = "/login", 1500);
            } else {
                console.error("Registration failed:", error);
                this.setState({
                    error: "Registration failed! Username may already be taken.",
                    success: null
                });
            }
        });
    };

    render() {
        const { username, password, confirmPassword, name, address, age, error, success } = this.state;

        return (
            <Container style={{ marginTop: "100px" }}>
                <Row className="justify-content-center">
                    <Col md="6">
                        <Card>
                            <CardHeader className="text-center">
                                <h3><b>Register</b></h3>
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
                                    <FormGroup>
                                        <Label for="confirmPassword">Confirm Password</Label>
                                        <Input
                                            type="password"
                                            name="confirmPassword"
                                            id="confirmPassword"
                                            placeholder="Confirm password"
                                            value={confirmPassword}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="name">Full Name</Label>
                                        <Input
                                            type="text"
                                            name="name"
                                            id="name"
                                            placeholder="Enter full name"
                                            value={name}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="address">Address</Label>
                                        <Input
                                            type="text"
                                            name="address"
                                            id="address"
                                            placeholder="Enter address"
                                            value={address}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="age">Age</Label>
                                        <Input
                                            type="number"
                                            name="age"
                                            id="age"
                                            placeholder="Enter age"
                                            value={age}
                                            onChange={this.handleChange}
                                            required
                                        />
                                    </FormGroup>

                                    {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                                    {success && <p style={{ color: 'green', textAlign: 'center' }}>{success}</p>}

                                    <div className="text-center">
                                        <Button color="success" type="submit">Register</Button>
                                    </div>
                                </Form>

                                <hr />
                                <p className="text-center">
                                    Already have an account?{" "}
                                    <a href="/login" style={{ textDecoration: "none" }}>
                                        Login
                                    </a>
                                </p>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default Register;
