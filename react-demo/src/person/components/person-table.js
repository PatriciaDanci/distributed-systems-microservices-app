import React from "react";
import Table from "../../commons/tables/table";
import { Button } from "reactstrap";

class PersonTable extends React.Component {
  // 🧩 This ensures the table re-renders when new props arrive (after delete or reload)
  componentDidUpdate(prevProps) {
    if (prevProps.tableData !== this.props.tableData) {
      this.forceUpdate();
    }
  }

  render() {
    const columns = [
      { Header: "Name", accessor: "name" },
      { Header: "Age", accessor: "age" },
      { Header: "Address", accessor: "address" },
      {
        Header: "Actions",
        accessor: "actions",
        Cell: (row) => {
          const person = row.original;
          return (
            <div style={{ textAlign: "center" }}>
              <Button
                size="sm"
                color="warning"
                onClick={() => this.props.onEdit(person)}
                style={{ marginRight: 10 }}
              >
                Edit
              </Button>
              <Button
                size="sm"
                color="danger"
                onClick={() => this.props.onDelete(person)}
              >
                Delete
              </Button>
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

export default PersonTable;
