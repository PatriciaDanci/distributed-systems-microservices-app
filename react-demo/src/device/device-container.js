import React from "react";
import APIResponseErrorMessage from "../commons/errorhandling/api-response-error-message";
import {
  Button,
  Card,
  CardHeader,
  Col,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
  Form,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import DeviceForm from "./components/device-form";
import DeviceFormUpdate from "./components/device-form-update";
import * as API_DEVICES from "./api/device-api";
import * as API_USERS from "../person/api/person-api";
import DeviceTable from "./device-table";

class DeviceContainer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: false,
      selectedDevice: null,
      tableData: [],
      isLoaded: false,
      errorStatus: 0,
      error: null,
      showAssignModal: false,
      deviceToAssign: null,
      usersList: [],
      selectedUserId: "",
    };
  }

  componentDidMount() {
    this.fetchDevices();
    this.fetchUsers();
  }

  fetchDevices() {
    API_DEVICES.getDevices((result, status, err) => {
      if (result !== null && status === 200) {
        this.setState({ tableData: result, isLoaded: true });
      } else {
        this.setState({ errorStatus: status, error: err });
      }
    });
  }

  fetchUsers() {
    API_USERS.getPersons((result, status, err) => {
      if (result !== null && status === 200) {
        this.setState({ usersList: result });
      } else {
        console.error("Failed to fetch users", err);
      }
    });
  }

  openAdd = () => this.setState({ selected: true, selectedDevice: null });
  openEdit = (device) => this.setState({ selected: true, selectedDevice: device });
  closeModal = () => this.setState({ selected: false, selectedDevice: null });

  reload = () => {
    this.closeModal();
    this.setState({ isLoaded: false }, () => this.fetchDevices());
  };

  handleDelete = (device) => {
    if (!device || !device.id) return;
    if (window.confirm(`Are you sure you want to delete ${device.name}?`)) {
      API_DEVICES.deleteDevice(device.id, (result, status, err) => {
        if (status === 204 || status === 200) {
          this.fetchDevices();
          this.setState({ errorStatus: 0, error: null });
        } else if (err) {
          this.setState({ errorStatus: status, error: err });
        }
      });
    }
  };

  handleAssign = (device) => {
    this.setState({
      showAssignModal: true,
      deviceToAssign: device,
      selectedUserId: "",
    });
  };

  closeAssignModal = () => {
    this.setState({
      showAssignModal: false,
      deviceToAssign: null,
      selectedUserId: "",
    });
  };

  confirmAssign = () => {
    const { deviceToAssign, selectedUserId } = this.state;
    if (!selectedUserId) {
      alert("Please select a user");
      return;
    }

    API_DEVICES.assignDeviceToUser(deviceToAssign.id, selectedUserId, (result, status, err) => {
      if ((status === 200 || status === 204) && result) {
        this.fetchDevices();
        this.setState({ errorStatus: 0, error: null });
        this.closeAssignModal();
      } else if (err) {
        this.setState({ errorStatus: status, error: err });
      }
    });
  };

  handleUnassign = (device) => {
    if (!device || !device.id) return;
    if (!window.confirm(`Are you sure you want to unassign ${device.name}?`)) return;

    API_DEVICES.unassignDevice(device.id, (result, status, err) => {
      if (status === 200 || status === 204) {
        this.fetchDevices();
        this.setState({ errorStatus: 0, error: null });
      } else if (err) {
        this.setState({ errorStatus: status, error: err });
      }
    });
  };

  render() {
    const {
      selected,
      selectedDevice,
      tableData,
      isLoaded,
      errorStatus,
      error,
      showAssignModal,
      deviceToAssign,
      usersList,
      selectedUserId,
    } = this.state;

    return (
      <div>
        <CardHeader>
          <strong>Device Management</strong>
        </CardHeader>

        <Card>
          <br />
          <Row>
            <Col sm={{ size: "8", offset: 1 }}>
              <Button color="primary" onClick={this.openAdd}>
                Add Device
              </Button>
            </Col>
          </Row>

          <br />

          <Row>
            <Col sm={{ size: "8", offset: 1 }}>
              {isLoaded && (
                <DeviceTable
                  tableData={tableData}
                  onEdit={this.openEdit}
                  onDelete={this.handleDelete}
                      onAssign={this.handleAssign}
                      onUnassign={this.handleUnassign}
                />
              )}
              {errorStatus > 0 && (
                <APIResponseErrorMessage errorStatus={errorStatus} error={error} />
              )}
            </Col>
          </Row>
        </Card>
        {/* Add/Edit Device Modal */}
        <Modal isOpen={selected} toggle={this.closeModal} size="lg">
          <ModalHeader toggle={this.closeModal}>
            {selectedDevice ? "Edit Device" : "Add Device"}
          </ModalHeader>
          <ModalBody>
            {selectedDevice ? (
              <DeviceFormUpdate
                device={selectedDevice}
                onCancel={this.closeModal}
                reloadHandler={this.reload}
              />
            ) : (
              <DeviceForm reloadHandler={this.reload} />
            )}
          </ModalBody>
        </Modal>

        {/* Assign Device to User Modal */}
        <Modal isOpen={showAssignModal} toggle={this.closeAssignModal}>
          <ModalHeader toggle={this.closeAssignModal}>
            Assign Device to User
          </ModalHeader>
          <ModalBody>
            <Form>
              <FormGroup>
                <Label for="deviceName">Device</Label>
                <Input
                  type="text"
                  id="deviceName"
                  value={deviceToAssign?.name || ""}
                  disabled
                />
              </FormGroup>
              <FormGroup>
                <Label for="userSelect">Select User</Label>
                <Input
                  type="select"
                  id="userSelect"
                  value={selectedUserId}
                  onChange={(e) => this.setState({ selectedUserId: e.target.value })}
                >
                  <option value="">-- Select a user --</option>
                  {usersList.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.username})
                    </option>
                  ))}
                </Input>
              </FormGroup>
              <Button color="primary" onClick={this.confirmAssign}>
                Assign
              </Button>{" "}
              <Button color="secondary" onClick={this.closeAssignModal}>
                Cancel
              </Button>
            </Form>
          </ModalBody>
        </Modal>
      </div>
    );
  }
}

export default DeviceContainer;
