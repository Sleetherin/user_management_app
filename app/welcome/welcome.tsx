import { Navbar, Form, Button, Row, Col,Container,Table } from "react-bootstrap"
import 'bootstrap/dist/css/bootstrap.min.css'




export function Welcome() {
  return (
    <main>
      
       {/*Navbar with search bar*/}
        <Navbar collapseOnSelect expand="lg" className="justify-content-between bg-dark" variant="dark">
          <Container>
            <Row className="g-2">
                <Navbar.Brand href="#home" className="text-3xl font-bold"> 
            User Management App
              </Navbar.Brand>
            </Row>
            <Row className="g-2">
              <Form className="d-flex flex-column flex-lg-row flex-sm-col gap-2 w-100">
                <Col sm={12} md={6} lg={8}>
                  <Form.Control
                  type="text"
                  placeholder="Name or Email"
                  className="mr-lg-2 "
                  />
                </Col>
                <Col sm={12} md={6} lg={4}>
                  <Button variant="info" type="submit">Search</Button>
                </Col>
              </Form>
            </Row>
          </Container>
        </Navbar>

        {/*Table of all the users displaying only name,email and company's name*/}
        <Table responsive bordered striped variant="dark" >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
            </tr>
          </thead>
          <tbody>
          </tbody>
        </Table>
    </main>

  );
}


