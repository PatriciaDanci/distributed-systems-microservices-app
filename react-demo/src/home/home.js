import React from 'react';
import BackgroundImg from '../commons/images/smart-devices.jpg'; // change the image to match your theme
import { Button, Container, Jumbotron } from 'reactstrap';

const backgroundStyle = {
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    width: "100%",
    height: "1920px",
    backgroundImage: `url(${BackgroundImg})`
};
const textStyle = { color: 'white' };

class Home extends React.Component {
    render() {
        return (
            <div>
                <Jumbotron fluid style={backgroundStyle}>
                    <Container fluid>
                        <h1 className="display-3" style={textStyle}>
                            Smart Energy Device Management Platform
                        </h1>
                        <p className="lead" style={textStyle}>
                            <b>
                                A distributed system for monitoring and managing smart energy devices in real time.
                            </b>
                        </p>
                        <hr className="my-2" />
                        <p style={textStyle}>
                            <b>
                                This platform enables efficient tracking of users and their registered devices, offering real-time
                                insights into energy consumption and automated device management. Designed as a microservice-based
                                architecture, it integrates user and device services for improved scalability, flexibility, and performance.
                            </b>
                        </p>
                        <p className="lead">
                            <Button color="primary" onClick={() => window.open('http://coned.utcluj.ro/~salomie/DS_Lic/')}>
                                Learn More
                            </Button>
                        </p>
                    </Container>
                </Jumbotron>
            </div>
        );
    }
}

export default Home;
