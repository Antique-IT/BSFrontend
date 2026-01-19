/** @format */

import { Pagination, Row, Col } from "react-bootstrap";

// Set the number of items per page as a constant
const REQUESTS_PER_PAGE = 6;

export default function RequestPagination({
  totalItems,
  currentPage,
  onPageChange,
}) {
  // 1. Calculate the total number of pages
  const totalPages = Math.ceil(totalItems / REQUESTS_PER_PAGE);

  if (totalPages <= 1) {
    return null; // Don't render pagination if there's only one or zero pages
  }

  // 2. Create an array of Pagination items
  const paginationItems = [];
  for (let number = 1; number <= totalPages; number++) {
    paginationItems.push(
      <Pagination.Item
        key={number}
        active={number === currentPage}
        onClick={() => onPageChange(number)}
      >
        {number}
      </Pagination.Item>
    );
  }

  return (
    <Row className="mt-3">
      <Col className="d-flex justify-content-center">
        <Pagination>
          <Pagination.Prev
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          />
          {paginationItems}
          <Pagination.Next
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      </Col>
    </Row>
  );
}

// Export the constant so PendingRequestTab can use it for slicing logic
export { REQUESTS_PER_PAGE };
