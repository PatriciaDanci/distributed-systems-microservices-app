import React from 'react';
import * as API_USERS from './api/person-api';
import APIResponseErrorMessage from '../commons/errorhandling/api-response-error-message';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  Col,
  Row,
  FormGroup,
  Input,
  Label,
} from 'reactstrap';

class PersonAccount extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      errorStatus: 0,
      error: null,
      id: null,
      name: '',
      age: '',
      address: '',
      successMessage: null,
      
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
      passwordMessage: null,
    };
  }

  componentDidMount() {
    API_USERS.getMyAccount((result, status, err) => {
        if (status === 200 && result) {
        this.setState({
          loading: false,
          id: result.id,
          name: result.name || '',
          age: result.age || '',
          address: result.address || '',
        });
      } else if (err) {
        this.setState({ loading: false, errorStatus: status, error: err });
      } else {
        this.setState({ loading: false });
      }
    });
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: name === 'age' ? (value === '' ? '' : Number(value)) : value });
  };

  handlePasswordChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = () => {
  const { name, age, address } = this.state;
  const body = {};
  if (name && name.trim().length > 0) body.name = name.trim();
  if (age !== '') body.age = age;
  if (address !== '') body.address = address;

    API_USERS.putMyAccount(body, (result, status, err) => {
      if (status === 200 || status === 204) {
            API_USERS.getMyAccount((res, st, er) => {
          if (st === 200 && res) {
            this.setState({
              id: res.id,
              name: res.name || '',
              age: res.age || '',
              address: res.address || '',
              errorStatus: 0,
              error: null,
              successMessage: 'Account updated successfully',
            });
            setTimeout(() => this.setState({ successMessage: null }), 3000);
          }
        });
      } else if (err) {
        this.setState({ errorStatus: status, error: err, successMessage: null });
      }
    });
  };

  handleChangePassword = () => {
    const { currentPassword, newPassword, confirmPassword } = this.state;
    if (!currentPassword || !newPassword) {
      this.setState({ passwordMessage: 'Please fill both current and new password fields' });
      return;
    }
    if (newPassword !== confirmPassword) {
      this.setState({ passwordMessage: 'New password and confirmation do not match' });
      return;
    }

    const body = { currentPassword, newPassword };
    API_USERS.changeMyPassword(body, (result, status, err) => {
      if (status === 200 || status === 204) {
        this.setState({ currentPassword: '', newPassword: '', confirmPassword: '', passwordMessage: 'Password changed successfully' });
        setTimeout(() => this.setState({ passwordMessage: null }), 3000);
      } else if (err) {
        this.setState({ passwordMessage: err });
      }
    });
  };

  render() {
  const { loading, name, age, address, errorStatus, error, successMessage, currentPassword, newPassword, confirmPassword } = this.state;

    if (loading) return <div>Loading...</div>;

    return (
      <div>
        <CardHeader>
          <strong>My Account</strong>
        </CardHeader>

        <Card>
          <br />
          <Row>
            <Col sm={{ size: '6', offset: 1 }}>
              <CardBody>
                <FormGroup>
                  <Label>Name</Label>
                  <Input name="name" value={name} onChange={this.handleChange} />
                </FormGroup>

                <FormGroup>
                  <Label>Age</Label>
                  <Input type="number" name="age" value={age} min={0} max={120} onChange={this.handleChange} />
                </FormGroup>

                <FormGroup>
                  <Label>Address</Label>
                  <Input name="address" value={address} onChange={this.handleChange} />
                </FormGroup>

                <hr />
                <h5>Change password</h5>
                <FormGroup>
                  <Label>Current password</Label>
                  <Input type="password" name="currentPassword" value={this.state.currentPassword} onChange={this.handlePasswordChange} />
                </FormGroup>
                <FormGroup>
                  <Label>New password</Label>
                  <Input type="password" name="newPassword" value={this.state.newPassword} onChange={this.handlePasswordChange} />
                </FormGroup>
                <FormGroup>
                  <Label>Confirm new password</Label>
                  <Input type="password" name="confirmPassword" value={this.state.confirmPassword} onChange={this.handlePasswordChange} />
                </FormGroup>
                <Row>
                  <Col sm={{ size: '8', offset: 1 }} style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                    <Button color="primary" onClick={this.handleSubmit}>
                      Save changes
                    </Button>
                    <Button
                      color="secondary"
                      onClick={this.handleChangePassword}
                      disabled={!(currentPassword && newPassword && confirmPassword && newPassword === confirmPassword)}
                    >
                      Change password
                    </Button>
                  </Col>
                </Row>

                {this.state.passwordMessage && <p style={{ color: 'green', textAlign: 'center', marginTop: 10 }}>{this.state.passwordMessage}</p>}

                {errorStatus > 0 && <APIResponseErrorMessage errorStatus={errorStatus} error={error} />}
                {successMessage && <p style={{ color: 'green', textAlign: 'center', marginTop: 10 }}>{successMessage}</p>}
              </CardBody>
            </Col>
          </Row>
        </Card>
      </div>
    );
  }
}

export default PersonAccount;
