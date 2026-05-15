// Import React
import React from "react";

// Import Bootstrap components
import { Navbar, Container, Card, Row, Col, Form, Button } from "react-bootstrap";

// App component
function App() {
  return (
    <>
      {/* Main container */}
      <div className="App">

        {/* ===== NAVBAR ===== */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>Mon Projet React</Navbar.Brand>
          </Container>
        </Navbar>

        {/* ===== TITLE ===== */}
        <h1 style={{ textAlign: "center", margin: "20px" }}>
          Bienvenue dans mon projet React
        </h1>

        {/* ===== FORM (required) ===== */}
        <Container style={{ maxWidth: "500px", marginBottom: "30px" }}>
          <Form>
            {/* Name field */}
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control type="text" placeholder="Entrez votre nom" />
            </Form.Group>

            {/* Email field */}
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Entrez votre email" />
            </Form.Group>

            {/* Submit button */}
            <Button variant="primary">Envoyer</Button>
          </Form>
        </Container>

        {/* ===== CARDS ===== */}
        <Container>
          <Row>

            {/* Card 1 */}
            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card 1</Card.Title>
                  <Card.Text>Contenu de la première carte</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card 2</Card.Title>
                  <Card.Text>Contenu de la deuxième carte</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col>
              <Card>
                <Card.Body>
                  <Card.Title>Card 3</Card.Title>
                  <Card.Text>Contenu de la troisième carte</Card.Text>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>

      </div>
    </>
  );
}

// Export component
export default App;