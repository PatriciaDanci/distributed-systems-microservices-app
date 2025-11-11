import {HOST} from '../../commons/hosts';
import RestApiClient from "../../commons/api/rest-client";

const endpoint = {
    person: '/people'
};

// Get token helper
function getAuthHeader() {
    const token = sessionStorage.getItem("token");
    return token ? { 'Authorization': 'Bearer ' + token } : {};
}

function getPersons(callback) {
    let request = new Request(HOST.backend_api + endpoint.person, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function getPersonById(id, callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/' + id, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function postPerson(user, callback) {
    let request = new Request(HOST.backend_api + endpoint.person, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(user)
    });
    RestApiClient.performRequest(request, callback);
}

function putPerson(id, user, callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/' + id, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(user)
    });
    RestApiClient.performRequest(request, callback);
}

function deletePerson(id, callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/' + id, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function getMyAccount(callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/me', {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function putMyAccount(user, callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/me', {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(user)
    });
    RestApiClient.performRequest(request, callback);
}

function changeMyPassword(body, callback) {
    let request = new Request(HOST.backend_api + endpoint.person + '/me/password', {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(body)
    });
    RestApiClient.performRequest(request, callback);
}

export {
    getPersons,
    getPersonById,
    postPerson,
    putPerson,
    deletePerson
    , getMyAccount, putMyAccount, changeMyPassword
};
