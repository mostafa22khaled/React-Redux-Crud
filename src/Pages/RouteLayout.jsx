import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

const RouteLayout = () => {
  return (
    <Container>
      <Header />
      <Row>
        <Col xs={12} md={{ span: 8, offset: 2 }}>
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default RouteLayout;
