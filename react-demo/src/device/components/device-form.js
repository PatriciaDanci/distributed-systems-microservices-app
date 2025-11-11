import React from 'react';
import validate from "./validators/device-validator";
import Button from "react-bootstrap/Button";
import * as API_DEVICES from "../api/device-api";
import APIResponseErrorMessage from "../../commons/errorhandling/api-response-error-message";
import { Col, Row, FormGroup, Input, Label } from "reactstrap";

class DeviceForm extends React.Component {
    constructor(props) {
        super(props);
        this.reloadHandler = this.props.reloadHandler;

        this.state = {
            errorStatus: 0,
            error: null,
            formIsValid: false,
            formControls: {
                name: {
                    value: '',
                    placeholder: 'Device name...',
                    valid: false,
                    touched: false,
                    validationRules: { minLength: 3, isRequired: true }
                },
                description: {
                    value: '',
                    placeholder: 'Description...',
                    valid: true,
                    touched: false
                },
                maxConsumption: {
                    value: '',
                    placeholder: 'Max consumption (kWh)...',
                    valid: false,
                    touched: false,
                    validationRules: { isRequired: true, isNumber: true }
                }
            }
        };
    }

    handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        const updatedControls = { ...this.state.formControls };
        const updatedFormElement = { ...updatedControls[name] };

        updatedFormElement.value = value;
        updatedFormElement.touched = true;
        updatedFormElement.valid = validate(value, updatedFormElement.validationRules);
        updatedControls[name] = updatedFormElement;

        let formIsValid = true;
        for (let element in updatedControls) {
            formIsValid = updatedControls[element].valid && formIsValid;
        }

        this.setState({ formControls: updatedControls, formIsValid });
    };

    addDevice = (device) => {
        return API_DEVICES.postDevice(device, (result, status, error) => {
            if (result !== null && (status === 200 || status === 201)) {
                console.log("Device added with id:", result.id);
                this.reloadHandler();
            } else {
                this.setState({ errorStatus: status, error });
            }
        });
    };

    handleSubmit = () => {
        let device = {
            name: this.state.formControls.name.value,
            description: this.state.formControls.description.value,
            maxConsumption: parseFloat(this.state.formControls.maxConsumption.value)
        };
        console.log(device);
        this.addDevice(device);
    };

    render() {
        return (
            <div>
                {["name", "description", "maxConsumption"].map((field) => (
                    <FormGroup key={field}>
                        <Label for={`${field}Field`}>
                            {field.charAt(0).toUpperCase() + field.slice(1)}
                        </Label>
                        <Input
                            type={field === "maxConsumption" ? "number" : "text"}
                            name={field}
                            id={`${field}Field`}
                            placeholder={this.state.formControls[field].placeholder}
                            onChange={this.handleChange}
                            value={this.state.formControls[field].value}
                            valid={this.state.formControls[field].valid}
                            required
                        />
                    </FormGroup>
                ))}

                <Row>
                    <Col sm={{ size: '4', offset: 8 }}>
                        <Button
                            type={"submit"}
                            disabled={!this.state.formIsValid}
                            onClick={this.handleSubmit}
                        >
                            Submit
                        </Button>
                    </Col>
                </Row>

                {this.state.errorStatus > 0 &&
                    <APIResponseErrorMessage errorStatus={this.state.errorStatus} error={this.state.error} />}
            </div>
        );
    }
}

export default DeviceForm;
