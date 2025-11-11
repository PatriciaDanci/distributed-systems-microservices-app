import React from "react";
import Table from "../commons/tables/table";
import { Button } from "reactstrap";

class DeviceTable extends React.Component {
  componentDidUpdate(prevProps) {
    if (prevProps.tableData !== this.props.tableData) {
      this.forceUpdate();
    }
  }

  render() {
    const columns = [
      { Header: "Name", accessor: "name" },
      { Header: "Description", accessor: "description" },
      { Header: "Address", accessor: "address" },
      { Header: "Max Consumption (kWh)", accessor: "maxConsumption" },
      {
        Header: "Assigned User",
        accessor: "userId",
        Cell: (row) => {
          const device = row.original;
          if (!device.userId) {
            return <span style={{ color: 'gray' }}>Not assigned</span>;
          }
          return (
            <div>
              <div style={{ fontSize: '0.85em', color: '#666' }}>
                {device.userId}
              </div>
            </div>
          );
        },
      },
      {
        Header: "Actions",
        Cell: (row) => {
          const device = row.original;
          return (
            <div style={{ textAlign: "center" }}>
              <Button
                size="sm"
                color="warning"
                onClick={() => this.props.onEdit(device)}
                style={{ marginRight: 10 }}
              >
                Edit
              </Button>
              <Button
                size="sm"
                color="danger"
                onClick={() => this.props.onDelete(device)}
                style={{ marginRight: 10 }}
              >
                Delete
              </Button>
              {!device.userId && (
                <Button
                  size="sm"
                  color="info"
                  onClick={() => this.props.onAssign(device)}
                >
                  Assign
                </Button>
              )}
              {device.userId && (
                <Button
                  size="sm"
                  color="secondary"
                  onClick={() => this.props.onUnassign(device)}
                  style={{ marginLeft: 6 }}
                >
                  Unassign
                </Button>
              )}
            </div>
          );
        },
      },
    ];

    const filters = [{ accessor: "name" }];

    return (
      <Table
        data={this.props.tableData}
        columns={columns}
        search={filters}
        pageSize={5}
      />
    );
  }
}

export default DeviceTable;
