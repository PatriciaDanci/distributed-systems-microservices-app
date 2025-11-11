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
} from "reactstrap";
import PersonForm from "./components/person-form";
import PersonFormUpdate from "./components/person-form-update";
import * as API_USERS from "./api/person-api";
import PersonTable from "./components/person-table";

class PersonContainer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: false,
      selectedPerson: null,
      tableData: [],
      isLoaded: false,
      errorStatus: 0,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchPersons();
  }

  fetchPersons() {
    API_USERS.getPersons((result, status, err) => {
      if (result !== null && status === 200) {
        this.setState({ tableData: result, isLoaded: true });
      } else {
        this.setState({ errorStatus: status, error: err });
      }
    });
  }

  openAdd = () => this.setState({ selected: true, selectedPerson: null });
  openEdit = (person) => this.setState({ selected: true, selectedPerson: person });
  closeModal = () => this.setState({ selected: false, selectedPerson: null });

  reload = () => {
    this.closeModal();
    this.setState({ isLoaded: false }, () => this.fetchPersons());
  };

  handleDelete = (person) => {
    if (!person || !person.id) {
      console.error("handleDelete called with undefined person:", person);
      return;
    }

    if (window.confirm(`Are you sure you want to delete ${person.name}?`)) {
      API_USERS.deletePerson(person.id, (result, status, err) => {
        if (status === 200 || status === 204) {
          console.log(`Person deleted: ${person.name}`);
          // Option 1: Re-fetch from backend to ensure sync
          this.fetchPersons();

          // Option 2 (optional) - also clear errors
          this.setState({ errorStatus: 0, error: null });
        } else if (err) {
          console.error("Failed to delete:", err);
          this.setState({ errorStatus: status, error: err });
        }
      });
    }
  };


  render() {
    const { selected, selectedPerson, tableData, isLoaded, errorStatus, error } = this.state;

    return (
      <div>
        <CardHeader>
          <strong>Person Management</strong>
        </CardHeader>

        <Card>
          <br />
          <Row>
            <Col sm={{ size: "8", offset: 1 }}>
              <Button color="primary" onClick={this.openAdd}>
                Add Person
              </Button>
            </Col>
          </Row>

          <br />

          <Row>
            <Col sm={{ size: "8", offset: 1 }}>
              {isLoaded && (
                <PersonTable
                  tableData={tableData}
                  onEdit={this.openEdit}
                  onDelete={this.handleDelete}
                />
              )}
              {errorStatus > 0 && (
                <APIResponseErrorMessage errorStatus={errorStatus} error={error} />
              )}
            </Col>
          </Row>
        </Card>

        <Modal isOpen={selected} toggle={this.closeModal} size="lg">
          <ModalHeader toggle={this.closeModal}>
            {selectedPerson ? "Edit Person" : "Add Person"}
          </ModalHeader>
          <ModalBody>
            {selectedPerson ? (
              <PersonFormUpdate
                person={selectedPerson}
                onCancel={this.closeModal}
                reloadHandler={this.reload}
              />
            ) : (
              <PersonForm reloadHandler={this.reload} />
            )}
          </ModalBody>
        </Modal>
      </div>
    );
  }
}

export default PersonContainer;
