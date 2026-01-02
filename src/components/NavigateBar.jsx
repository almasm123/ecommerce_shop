import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import axios from 'axios';

function NavigateBar() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get('http://localhost:4000/Products');
      setProducts(response.data);
    };
    fetchProducts();
  }, []);

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/Login/almas">
              Login
            </Nav.Link>
            <Nav.Link as={Link} to="/SignUp">
              Signup
            </Nav.Link>
            <Nav.Link as={Link} to="/Product">
              Product
            </Nav.Link>
            <Nav.Link as={Link} to="/TodoApp">
              TodoApp
            </Nav.Link>
            <Nav.Link as={Link} to="/newproduct">
              NewProduct
            </Nav.Link>
            <Nav.Link as={Link} to="/Updateproduct/1">
              UpdateProduct
            </Nav.Link>
            {products.map(product => (
              <Nav.Link key={product.id} as={Link} to={`/updateproduct/${product.id}`}>
                Update {product.title}
              </Nav.Link>
            ))}
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigateBar;
