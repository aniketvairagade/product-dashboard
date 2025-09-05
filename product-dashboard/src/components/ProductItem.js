import { Button, Card } from 'react-bootstrap';

const ProductItem = ({ product, onEdit, onDelete }) => 
{
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        style={{ height: '200px', objectFit: 'contain', padding: '1rem' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">${product.price.toFixed(2)}</Card.Subtitle>
        <Card.Text className="text-capitalize text-secondary">{product.category}</Card.Text>
        <div className="mt-auto d-flex justify-content-between">
          <Button variant="outline-primary" size="sm" onClick={() => onEdit(product)}>
            Edit
          </Button>
          <Button variant="outline-danger" size="sm" onClick={() => onDelete(product.id)}>
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductItem;