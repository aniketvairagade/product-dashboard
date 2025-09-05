import { Col, Form, Row } from 'react-bootstrap';

const SearchFilter = ({ searchTerm, setSearchTerm, category, setCategory, categories }) => {
  return (
    <Form className="mb-4">
      <Row className="align-items-center">
        <Col xs={12} md={8} className="mb-2 mb-md-0">
          <Form.Control
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>
        <Col xs={12} md={4}>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat
                  .split(' ')
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchFilter;