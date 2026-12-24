import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {useContext} from "react";
import {MovieContext} from "../../Pages/Home";

const Navigation = () => {
    const {setSearchTerm, searchMovies} = useContext(MovieContext);

    return (
        <>
            <Navbar
                expand="lg"
                bg="dark"
                data-bs-theme="dark"
                className="py-3 shadow-sm"
            >
                <Container>
                    <Navbar.Brand href="#" className="fw-bold fs-4">
                        Navbar scroll
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="navbarScroll"/>

                    <Navbar.Collapse id="navbarScroll">
                        <Nav className="mx-auto my-3 my-lg-0 gap-lg-3">
                            <Nav.Link href="#action1" className="fw-medium">
                                Home
                            </Nav.Link>

                            <Nav.Link href="#action2" className="fw-medium">
                                Link
                            </Nav.Link>

                            <NavDropdown
                                title="Link"
                                id="navbarScrollingDropdown"
                            >
                                <NavDropdown.Item href="#action3">
                                    Action
                                </NavDropdown.Item>

                                <NavDropdown.Item href="#action4">
                                    Another action
                                </NavDropdown.Item>

                                <NavDropdown.Divider/>

                                <NavDropdown.Item href="#action5">
                                    Something else here
                                </NavDropdown.Item>
                            </NavDropdown>

                            <Nav.Link href="#" disabled>
                                Link
                            </Nav.Link>
                        </Nav>

                        <Form className="d-flex flex-column flex-sm-row gap-2 mt-3 mt-lg-0" onSubmit={(event) => event.preventDefault()}>
                            <Form.Control
                                type="search"
                                placeholder="Search..."
                                aria-label="Search"
                                className="rounded-3"
                                onChange={(event) => setSearchTerm(event.currentTarget.value)}
                            />

                            <Button
                                type="button"
                                variant="outline-light"
                                className="rounded-3 px-4"
                                onClick={searchMovies}
                            >
                                Search
                            </Button>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>

    );
};

export default Navigation;
