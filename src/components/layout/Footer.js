/** @format */

// bsapp/src/components/layout/Footer.js
import React from "react";
import { Container, Row, Col, ListGroup, Image } from "react-bootstrap";
import "../../styles/styles.css";
import philSeal from "../../assets/img/phil-seal.png";

function AppFooter() {
  return (
    <footer className='py-4 sfont bg-dark bg-gradient text-light w-100'>
      <Container>
        <Col xs={12}>
          <Row className='ms-3'>
            <Col md={3} xs={12} className='mb-2'>
              <Image className='w-100' src={philSeal} />
            </Col>
            <Col md={3} xs={12} className='mb-2'>
              <h5>Republic of the Philippines</h5>
              <p>
                All content is in the public domain unless otherwise stated.
              </p>
            </Col>
            <Col md={3} xs={12} className='mb-2'>
              <div>
                <h5>About GOV PH</h5>
                <p>
                  Learn more about the Philippine government, its structure, how
                  government works and the people behind it.
                </p>
              </div>
              <ListGroup className='list-group-flush'>
                <ListGroup.Item className='bg-transparent'>
                  <a href='http://www.gov.ph/' target='_blank' rel='noreferrer'>
                    GOV PH
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://www.gov.ph/data'
                    target='_blank'
                    rel='noreferrer'>
                    Open Data Portal
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://www.officialgazette.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Official Gazette
                  </a>
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col md={3} xs={12} className='mb-2'>
              <h5>Government Links</h5>
              <ListGroup className='list-group-flush'>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://president.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Office of the President
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a href='http://ovp.gov.ph/' target='_blank' rel='noreferrer'>
                    Office of the Vice President
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://www.senate.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Senate of the Philippines
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://www.congress.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    House of Representatives
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://sc.judiciary.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Supreme Court
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://ca.judiciary.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Court of Appeals
                  </a>
                </ListGroup.Item>
                <ListGroup.Item className='bg-transparent'>
                  <a
                    href='http://sb.judiciary.gov.ph/'
                    target='_blank'
                    rel='noreferrer'>
                    Sandiganbayan
                  </a>
                </ListGroup.Item>
              </ListGroup>
            </Col>
          </Row>
        </Col>
      </Container>
    </footer>
  );
}

export default AppFooter;
