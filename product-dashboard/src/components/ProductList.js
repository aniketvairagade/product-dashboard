import { Col, Row } from 'react-bootstrap';
import ProductItem from './ProductItem';

const ProductList = ({ products, onEdit, onDelete }) => 
{
  if (!products.length) 
  {
    return <p>No products found.</p>;
  }

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <ProductItem product={product} onEdit={onEdit} onDelete={onDelete} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;