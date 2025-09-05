import { useEffect, useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';

const initialFormState = {
  title: '',
  price: '',
  description: '',
  category: '',
  image: ''
};

const ProductForm = ({ onSubmit, onCancel, initialData }) => 
{
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => 
  {
    if (initialData) 
    {
      setFormData(
      {
        title: initialData.title || '',
        price: initialData.price || '',
        description: initialData.description || '',
        category: initialData.category || '',
        image: initialData.image || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => 
  {
    const { name, value } = e.target;
    setFormData((prev) => (
    {
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => 
  {
    e.preventDefault();
    if (!formData.title || !formData.price || !formData.category) 
    {
      alert('Please fill in at least title, price, and category.');
      return;
    }
    onSubmit(
    {
      ...formData,
      price: parseFloat(formData.price)
    });
    setFormData(initialFormState);
  };

  // Frontend start
  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <Card.Title>{initialData ? 'Edit Product' : 'Add New Product'}</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formTitle">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter product title"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPrice">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formCategory">
            <Form.Label>Category</Form.Label>
            <Form.Control
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Enter category"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formDescription">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter description"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formImage">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </Form.Group>

          <div>
            <Button variant="primary" type="submit" className="me-2">
              {initialData ? 'Update' : 'Add'}
            </Button>
            {onCancel && (
              <Button variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};
// Frontend end

export default ProductForm;