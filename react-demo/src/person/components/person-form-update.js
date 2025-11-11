import React from 'react';
import Button from "react-bootstrap/Button";
import * as API_USERS from "../api/person-api";
import APIResponseErrorMessage from "../../commons/errorhandling/api-response-error-message";
import { Col, Row, FormGroup, Input, Label } from 'reactstrap';

class PersonFormUpdate extends React.Component {
  constructor(props) {
    super(props);

    const p = props.person || {};
    this.state = {
      errorStatus: 0,
      error: null,
      // backend expects `email` in PersonDetailsDTO
      email: p.email || p.username || "",
      name: p.name || "",
      age: p.age ?? "",
      address: p.address || ""
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    // normalize age to number (or empty)
    this.setState({ [name]: name === "age" ? (value === "" ? "" : Number(value)) : value });
  };

  isValid = () => {
    const { email, name, age, address } = this.state;
    if (!email || email.trim().length === 0) return false;
    // simple client-side email validation
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i;
    if (!re.test(String(email).toLowerCase())) return false;
    if (!name || name.trim().length < 3) return false;
    if (age === "" || Number.isNaN(age) || age < 0 || age > 120) return false;
    if (!address || address.trim().length < 3) return false;
    return true;
  };

  handleSubmit = () => {
    if (!this.isValid()) return;

    const { person, reloadHandler } = this.props;
    const body = {
      // backend expects the field `email`
      email: this.state.email,
      name: this.state.name,
      age: this.state.age,
      address: this.state.address
    };

    API_USERS.putPerson(person.id, body, (result, status, error) => {
      if (status === 204 || status === 200) {
        // closes modal + refresh table
        this.setState({ errorStatus: 0, error: null });
        reloadHandler();
      } else if (error) {
        this.setState({ errorStatus: status, error });
      }
    });
  };

  render() {
    const { onCancel } = this.props;
  const { email, name, age, address, errorStatus, error } = this.state;

    return (
      <div>
        <FormGroup>
          <Label>Email</Label>
          <Input
            name="email"
            type="email"
            value={email}
            placeholder="user@example.com"
            onChange={this.handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>Name</Label>
          <Input
            name="name"
            value={name}
            placeholder="Name..."
            onChange={this.handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Age</Label>
          <Input
            type="number"
            name="age"
            value={age}
            placeholder="Age..."
            min={0}
            max={120}
            onChange={this.handleChange}
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Address</Label>
          <Input
            name="address"
            value={address}
            placeholder="Cluj, Zorilor, Str. Lalelelor 21..."
            onChange={this.handleChange}
            required
          />
        </FormGroup>

        <Row>
          <Col sm={{ size: '4', offset: 4 }}>
            <Button variant="secondary" onClick={onCancel} style={{ marginRight: 10 }}>
              Cancel
            </Button>
            <Button variant="primary" onClick={this.handleSubmit} disabled={!this.isValid()}>
              Save changes
            </Button>
          </Col>
        </Row>

        {errorStatus > 0 && (
          <APIResponseErrorMessage errorStatus={errorStatus} error={error} />
        )}
      </div>
    );
  }
}

export default PersonFormUpdate;
