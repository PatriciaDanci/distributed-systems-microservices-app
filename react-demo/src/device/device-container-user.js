import React from "react";
import { Card, CardHeader, Col, Row } from "reactstrap";
import * as API_DEVICES from "./api/device-api";
import Table from "../commons/tables/table";
import APIResponseErrorMessage from "../commons/errorhandling/api-response-error-message";
import { jwtDecode } from "jwt-decode"; 

class DeviceContainerUser extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      devices: [],
      isLoaded: false,
      errorStatus: 0,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchUserDevices();
  }

  getUserIdFromToken() {
    const token = sessionStorage.getItem("token");
    if (!token) return null;
    try {
      const decoded = jwtDecode(token);
      return decoded.userId || sessionStorage.getItem("userId");
    } catch (e) {
      console.error("Failed to decode JWT", e);
      return sessionStorage.getItem("userId");
    }
  }

  fetchUserDevices() {
    const userId = this.getUserIdFromToken();
    if (!userId) {
      console.error("No user ID found in token or sessionStorage");
      this.setState({ errorStatus: 401, error: "Unauthorized" });
      return;
    }

    API_DEVICES.getDevicesByUserId(userId, (result, status, err) => {
      if (result !== null && status === 200) {
        this.setState({
          devices: result,
          isLoaded: true,
          errorStatus: 0,
          error: null,
        });
      } else {
        this.setState({
          errorStatus: status,
          error: err,
        });
      }
    });
  }

  render() {
    const { devices, isLoaded, errorStatus, error } = this.state;

    const columns = [
      { Header: "Name", accessor: "name" },
      { Header: "Description", accessor: "description" },
      { Header: "Address", accessor: "address" },
      { Header: "Max Consumption (kWh)", accessor: "maxConsumption" },
      { Header: "Date Added", accessor: "dateAdded" },
    ];

    return (
      <div>
        <CardHeader>
          <strong>My Devices</strong>
        </CardHeader>

        <Card>
          <br />
          <Row>
            <Col sm={{ size: "10", offset: 1 }}>
              {isLoaded && (
                <Table
                  data={devices}
                  columns={columns}
                  search={[{ accessor: "name" }]}
                  pageSize={5}
                />
              )}
              {errorStatus > 0 && (
                <APIResponseErrorMessage
                  errorStatus={errorStatus}
                  error={error}
                />
              )}
            </Col>
          </Row>
        </Card>
      </div>
    );
  }
}

export default DeviceContainerUser;
