
import { HOST } from '../../commons/hosts';
import RestApiClient from "../../commons/api/rest-client";

function assignDeviceToUser(deviceId, userId, callback) {
    let request = new Request(
        HOST.backend_api_device + endpoint.device + '/' + deviceId + '/assign/' + userId,
        {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                ...getAuthHeader()
            }
        }
    );
    RestApiClient.performRequest(request, callback);
}

const endpoint = {
    device: '/devices'
};

function getAuthHeader() {
    const token = sessionStorage.getItem("token");
    return token ? { 'Authorization': 'Bearer ' + token } : {};
}

function getDevices(callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function getDeviceById(id, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device + '/' + id, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function postDevice(device, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(device)
    });
    RestApiClient.performRequest(request, callback);
}

function putDevice(id, device, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device + '/' + id, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        },
        body: JSON.stringify(device)
    });
    RestApiClient.performRequest(request, callback);
}

function deleteDevice(id, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device + '/' + id, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function unassignDevice(deviceId, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device + '/' + deviceId + '/assign', {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

function getDevicesByUserId(userId, callback) {
    let request = new Request(HOST.backend_api_device + endpoint.device + '/user/' + userId, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...getAuthHeader()
        }
    });
    RestApiClient.performRequest(request, callback);
}

export {
    getDevices,
    getDeviceById,
    postDevice,
    putDevice,
    deleteDevice,
    getDevicesByUserId
    ,assignDeviceToUser
    ,unassignDevice
};
