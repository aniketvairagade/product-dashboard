import { useEffect, useState } from 'react';
import { Container, Navbar } from 'react-bootstrap';
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  fetchProductsByCategory,
  updateProduct
} from './api';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchFilter from './components/SearchFilter';

const App = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  useEffect(() => {
    if (category) {
      fetchProductsByCategory(category)
        .then((res) => setProducts(res.data))
        .catch((err) => console.error(err));
    } else {
      loadProducts();
    }
  }, [category]);

  const loadProducts = () => {
    fetchProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  };

  const loadCategories = () => {
    fetch('https://fakestoreapi.com/products/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  };

  const handleAddProduct = (product) => {
    addProduct(product)
      .then((res) => {
        setProducts((prev) => [res.data, ...prev]);
        alert('Product added successfully!');
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to add product.');
      });
  };

  const handleEditProduct = (product) => {
    updateProduct(product.id, product)
      .then((res) => {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? res.data : p))
        );
        setEditingProduct(null);
        alert('Product updated successfully!');
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to update product.');
      });
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    deleteProduct(id)
      .then(() => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        alert('Product deleted successfully!');
      })
      .catch((err) => {
        console.error(err);
        alert('Failed to delete product.');
      });
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // return (
  //   <Container className="my-4">
  //     <h1 className="text-center mb-4 text-primary">Product Management Dashboard</h1>

  //     <SearchFilter
  //       searchTerm={searchTerm}
  //       setSearchTerm={setSearchTerm}
  //       category={category}
  //       setCategory={setCategory}
  //       categories={categories}
  //     />

  //     <ProductForm
  //       onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
  //       onCancel={() => setEditingProduct(null)}
  //       initialData={editingProduct}
  //     />

  //     <ProductList
  //       products={filteredProducts}
  //       onEdit={(product) => setEditingProduct(product)}
  //       onDelete={handleDeleteProduct}
  //     />
  //   </Container>
  // );

return (
  <>
    <Navbar bg="light" variant="light" color="white" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand href="#">Product Management Dashboard</Navbar.Brand>
        {/* Optional: Add Nav links here if needed */}
        {/* <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
        </Nav> */}
      </Container>
    </Navbar>

    <Container>
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <ProductForm
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        onCancel={() => setEditingProduct(null)}
        initialData={editingProduct}
      />

      <ProductList
        products={filteredProducts}
        onEdit={(product) => setEditingProduct(product)}
        onDelete={handleDeleteProduct}
      />
    </Container>
  </>
);
};

export default App;