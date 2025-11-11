import React, { Component } from "react";
import ReactTable from "react-table";
import "react-table/react-table.css";
import Field from "./fields/Field";
import { Col, Row } from "react-bootstrap";

class Table extends Component {
  constructor(props) {
    super(props);

    this.state = {
      data: props.data,
      columns: props.columns,
      search: props.search,
      filters: [],
      getTrPropsFunction: props.getTrProps,
      pageSize: props.pageSize || 10,
    };
  }

  // Sync data from props → state whenever the parent updates it
  componentDidUpdate(prevProps) {
    if (prevProps.data !== this.props.data) {
      this.setState({ data: this.props.data });
    }
  }

  filter(data) {
    // Default to accepting the row; any non-empty filter that doesn't match will reject it
    let accepted = true;

    (this.state.filters || []).forEach((val) => {
      const filterValue = (val && val.value != null ? String(val.value) : "")
        .toLowerCase()
        .trim();

      // Skip empty filters
      if (!filterValue) return;

      const cellValue = (data && val && val.accessor in data && data[val.accessor] != null)
        ? String(data[val.accessor]).toLowerCase()
        : "";

      if (!cellValue.includes(filterValue)) {
        accepted = false;
      }
    });

    return accepted;
  }

  // Updated: no direct mutation of state
  handleChange(event, index, header) {
    const { value } = event.target;

    this.setState((prevState) => {
      const newFilters = [...prevState.filters];
      newFilters[index] = { value, accessor: header };
      return { filters: newFilters };
    });
  }

  getTRPropsType(state, rowInfo) {
    if (rowInfo) {
      return {
        style: {
          textAlign: "center",
        },
      };
    } else return {};
  }

  render() {
    const { data } = this.state;
    const filteredData = data ? data.filter((row) => this.filter(row)) : [];

    return (
      <div>
        <Row>
          {this.state.search.map((header, index) => (
            <Col key={index}>
              <div>
                <Field
                  id={header.accessor}
                  label={header.accessor}
                  onChange={(e) => this.handleChange(e, index, header.accessor)}
                />
              </div>
            </Col>
          ))}
        </Row>

        <Row>
          <Col>
            <ReactTable
              data={filteredData}
              resolveData={(data) => data.map((row) => row)}
              columns={this.state.columns}
              defaultPageSize={this.state.pageSize}
              getTrProps={this.getTRPropsType}
              showPagination={true}
              style={{
                height: "300px",
              }}
            />
          </Col>
        </Row>
      </div>
    );
  }
}

export default Table;
