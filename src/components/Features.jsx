import React from "react";
import { Card, Col, Row, Container , Button} from "react-bootstrap";
import img_avatar from "../assets/img_avatar.png"
const Features = () => {
  const items = [
    { id: 1, title: "Card 1", text: "This is the first card",img_avatar},
    { id: 2, title: "Card 2", text: "This is the second card",img_avatar },
    { id: 3, title: "Card 3", text: "This is the third card",img_avatar },
     { id: 4, title: "Card 3", text: "This is the fourth card",img_avatar },
      { id: 5, title: "Card 3", text: "This is the fiveth card",img_avatar },
       { id: 6, title: "Card 3", text: "This is the sixth card",img_avatar },
  ];

  return (
     <Container className="my-4 ">
      <Row>
        {items.map((item) => (
          <Col key={item.id} sm={12} md={6} lg={4} className="mb-4">
            <Card className="hover:shadow-lg hover:scale-105 transition-all duration-300">
              <Card.Img variant="top" src={item.img_avatar} />
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>{item.text}</Card.Text>
                <Button
                  variant="primary"
                  onClick={() => handleClick(item.id, item.title)}
                >
                  Go to {item.title}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Features;
