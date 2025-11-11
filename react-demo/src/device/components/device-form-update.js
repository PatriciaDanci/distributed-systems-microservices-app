import React from 'react';
import Button from "react-bootstrap/Button";
import * as API_DEVICES from "../api/device-api";
import APIResponseErrorMessage from "../../commons/errorhandling/api-response-error-message";
import { Col, Row, FormGroup, Input, Label } from 'reactstrap';

class DeviceFormUpdate extends React.Component {
  constructor(props) {
    super(props);
    const d = props.device || {};
    this.state = {
      errorStatus: 0,
      error: null,
      name: d.name || "",
      description: d.description || "",
      address: d.address || "",
      maxConsumption: d.maxConsumption || ""
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  isValid = () => {
    const { name, maxConsumption } = this.state;
    if (!name || name.trim().length < 3) return false;
    // Address is optional - it's set automatically when device is assigned to a user
    if (maxConsumption === "" || isNaN(maxConsumption) || maxConsumption < 0) return false;
    return true;
  };

  handleSubmit = () => {
    if (!this.isValid()) return;

    const { device, reloadHandler } = this.props;
    const body = {
      name: this.state.name,
      description: this.state.description,
      address: this.state.address || null, // Allow null/empty address
      maxConsumption: parseFloat(this.state.maxConsumption)
    };

    API_DEVICES.putDevice(device.id, body, (result, status, error) => {
      if (status === 204 || status === 200) {
        this.setState({ errorStatus: 0, error: null });
        reloadHandler();
      } else if (error) {
        this.setState({ errorStatus: status, error });
      }
    });
  };

  render() {
    const { onCancel } = this.props;
    const { name, description, address, maxConsumption, errorStatus, error } = this.state;

    return (
      <div>
        <FormGroup>
          <Label>Name</Label>
          <Input name="name" value={name} onChange={this.handleChange} required />
        </FormGroup>

        <FormGroup>
          <Label>Description</Label>
          <Input name="description" value={description} onChange={this.handleChange} />
        </FormGroup>

        <FormGroup>
          <Label>Address</Label>
          <Input 
            name="address" 
            value={address || "(Not assigned - will be set when assigned to a user)"} 
            onChange={this.handleChange} 
            readOnly 
            disabled
          />
          <small className="text-muted">
            Address is automatically set when device is assigned to a user
          </small>
        </FormGroup>

        <FormGroup>
          <Label>Max Consumption (kWh)</Label>
          <Input
            type="number"
            name="maxConsumption"
            value={maxConsumption}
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

export default DeviceFormUpdate;
