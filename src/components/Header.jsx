import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';

function Header(props) {
    return (
        <Navbar className="bg-dark" variant="dark">
            <Container>
                <Navbar.Brand className='navbar-heading' onClick={() => {
                    props.changePage('movielist')
                }}>Cine Tracker</Navbar.Brand>
                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                    <Nav>
                        <Nav.Link onClick={() => {
                            props.changePage('movielist')
                        }}>
                            Home
                        </Nav.Link>
                        <Nav.Link onClick={() => {
                            props.changePage('watchlist')
                        }}>
                            Watchlist
                        </Nav.Link>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>

    )
}

export default Header