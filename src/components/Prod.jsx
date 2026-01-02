import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import useFetch from './custom-hook/useFetch';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaFilter, FaShoppingCart, FaEdit, FaTrash, FaStar } from 'react-icons/fa';

const Prod = () => {
  let navigate = useNavigate();
  const { products, error, isLoading } = useFetch("https://fakestoreapi.com/products");
  
  // State for search and filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [cartItems, setCartItems] = useState([]);

  // Get unique categories from products
  const categories = ['all', ...new Set(products.map(product => product.category))];

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating.rate - a.rating.rate;
        default:
          return a.title.localeCompare(b.title);
      }
    });

  // Add to cart functionality
  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    alert(`${product.title} added to cart!`);
  };

  // Delete product functionality (FakeStore API doesn't support DELETE)
  const deleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      alert('Note: FakeStore API is read-only. In a real application, this would delete the product.');
      // In a real app, you would make a DELETE request here
    }
  };

  if (isLoading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h3 className="mt-3">Loading Products...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4" role="alert">
        <h4>Error Loading Products</h4>
        <p>{error}</p>
        <Button variant="outline-danger" onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      {/* Header Section */}
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="text-center mb-4">
            <FaShoppingCart className="me-3" />
            Product Catalog
          </h1>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </Form.Select>
        </div>
        <div className="col-md-3 mb-3">
          <Form.Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Sort by Rating</option>
          </Form.Select>
        </div>
        <div className="col-md-2 mb-3">
          <Button 
            variant="success" 
            className="w-100"
            onClick={() => navigate('/newproduct/')}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Results Summary */}
      <div className="row mb-3">
        <div className="col-12">
          <p className="text-muted">
            Showing {filteredAndSortedProducts.length} of {products.length} products
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== 'all' && ` in ${selectedCategory}`}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="row">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts.map((product) => (
            <Col key={product.id} lg={3} md={4} sm={6} className="mb-4">
              <Card className="h-100 product-card shadow-sm">
                <div className="product-image-container">
                  <Card.Img
                    variant="top"
                    src={product.image}
                    className="product-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
                    }}
                  />
                  <div className="product-overlay">
                    <Badge bg="secondary" className="category-badge">
                      {product.category}
                    </Badge>
                  </div>
                </div>

                <Card.Body className="d-flex flex-column">
                  <Card.Title className="product-title">
                    {product.title.length > 50 
                      ? `${product.title.substring(0, 50)}...` 
                      : product.title
                    }
                  </Card.Title>
                  
                  <Card.Text className="product-description flex-grow-1">
                    {product.description.length > 100 
                      ? `${product.description.substring(0, 100)}...` 
                      : product.description
                    }
                  </Card.Text>

                  <div className="product-rating mb-2">
                    <FaStar className="text-warning me-1" />
                    <span className="me-2">{product.rating.rate}</span>
                    <small className="text-muted">({product.rating.count} reviews)</small>
                  </div>

                  <div className="product-price mb-3">
                    <h4 className="text-primary mb-0">${product.price}</h4>
                  </div>
                </Card.Body>

                <Card.Footer className="bg-transparent border-top-0">
                  <div className="d-grid gap-2">
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="mb-2"
                    >
                      <FaShoppingCart className="me-2" />
                      Add to Cart
                    </Button>
                    
                    <div className="d-flex gap-2">
                      <Button 
                        variant="outline-secondary" 
                        size="sm"
                        onClick={() => navigate(`/Updateproduct/${product.id}`)}
                        className="flex-fill"
                      >
                        <FaEdit className="me-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => deleteProduct(product.id)}
                        className="flex-fill"
                      >
                        <FaTrash className="me-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card.Footer>
              </Card>
            </Col>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h3 className="text-muted">No products found</h3>
            <p className="text-muted">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'No products available at the moment'
              }
            </p>
            <Button 
              variant="primary" 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Cart Summary */}
      {cartItems.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <Card className="bg-light">
              <Card.Body>
                <h5>Shopping Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</h5>
                <p className="mb-0">
                  Total: ${cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                </p>
              </Card.Body>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prod; 