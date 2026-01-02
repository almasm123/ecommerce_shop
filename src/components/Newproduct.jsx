import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Grid2, Paper, TextField, Typography, Alert, Box, Chip } from "@mui/material";
import { FaImage, FaSave, FaTimes, FaUpload } from "react-icons/fa";

export const Newproduct = () => {
  const navigate = useNavigate();
  
  let paperstyle = {
    width: 500,
    margin: "20px auto",
    padding: "30px",
  };

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: {
      rate: "",
      count: "",
    },
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState("https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg");
  const [successMessage, setSuccessMessage] = useState("");

  // Categories for selection
  const categories = [
    "men's clothing",
    "women's clothing", 
    "jewelery",
    "electronics"
  ];

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    
    if (!newProduct.title.trim()) {
      newErrors.title = "Title is required";
    } else if (newProduct.title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }
    
    if (!newProduct.price) {
      newErrors.price = "Price is required";
    } else if (isNaN(newProduct.price) || parseFloat(newProduct.price) <= 0) {
      newErrors.price = "Price must be a positive number";
    }
    
    if (!newProduct.description.trim()) {
      newErrors.description = "Description is required";
    } else if (newProduct.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }
    
    if (!newProduct.category) {
      newErrors.category = "Category is required";
    }
    
    if (!newProduct.image.trim()) {
      newErrors.image = "Image URL is required";
    }
    
    if (!newProduct.rating.rate) {
      newErrors.ratingRate = "Rating is required";
    } else if (isNaN(newProduct.rating.rate) || parseFloat(newProduct.rating.rate) < 0 || parseFloat(newProduct.rating.rate) > 5) {
      newErrors.ratingRate = "Rating must be between 0 and 5";
    }
    
    if (!newProduct.rating.count) {
      newErrors.ratingCount = "Review count is required";
    } else if (isNaN(newProduct.rating.count) || parseInt(newProduct.rating.count) < 0) {
      newErrors.ratingCount = "Review count must be a positive number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  let handleChange = (e) => {
    let { value, name } = e.target;
    
    if (name.includes("rating.")) {
      let fieldname = name.split("rating.")[1];
      setNewProduct({
        ...newProduct,
        rating: {
          ...newProduct.rating,
          [fieldname]: value,
        },
      });
    } else {
      setNewProduct({
        ...newProduct,
        [name]: value,
      });
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Handle image URL change with preview
  const handleImageChange = (e) => {
    const { value } = e.target;
    setNewProduct(prev => ({ ...prev, image: value }));
    setImagePreview(value);
    
    if (errors.image) {
      setErrors(prev => ({ ...prev, image: "" }));
    }
  };

  // Reset form
  const resetForm = () => {
    setNewProduct({
      title: "",
      price: "",
      description: "",
      category: "",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      rating: {
        rate: "",
        count: "",
      },
    });
    setImagePreview("https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg");
    setErrors({});
    setSuccessMessage("");
  };

  let handleAdd = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // FakeStore API doesn't support POST, so we'll simulate success
      // In a real application, you would make a POST request here
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      setSuccessMessage("Product form submitted successfully! (Note: FakeStore API is read-only)");
      setTimeout(() => {
        navigate('/product');
      }, 2000);
      
    } catch (error) {
      setErrors({ submit: "Error processing form. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-save draft to localStorage
  useEffect(() => {
    const savedDraft = localStorage.getItem('productDraft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setNewProduct(draft);
        setImagePreview(draft.image);
      } catch (error) {
        console.log('Error loading draft');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('productDraft', JSON.stringify(newProduct));
  }, [newProduct]);

  return (
    <div className="container-fluid p-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <Paper elevation={20} style={paperstyle}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h4" component="h1" color="primary">
                Create New Product
              </Typography>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => navigate('/product')}
                startIcon={<FaTimes />}
              >
                Cancel
              </Button>
            </Box>

            {successMessage && (
              <Alert severity="success" sx={{ mb: 3 }}>
                {successMessage}
              </Alert>
            )}

            {errors.submit && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {errors.submit}
              </Alert>
            )}

            <Grid2 component="form" style={{ display: "grid", gap: "20px" }} onSubmit={handleAdd}>
              {/* Title Field */}
              <TextField
                value={newProduct.title}
                name="title"
                label="Product Title *"
                variant="outlined"
                fullWidth
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
                placeholder="Enter product title"
              />

              {/* Category Field */}
              <TextField
                select
                name="category"
                value={newProduct.category}
                label="Category *"
                variant="outlined"
                fullWidth
                onChange={handleChange}
                error={!!errors.category}
                helperText={errors.category}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </TextField>

              {/* Price Field */}
              <TextField
                name="price"
                value={newProduct.price}
                label="Price *"
                variant="outlined"
                type="number"
                fullWidth
                onChange={handleChange}
                error={!!errors.price}
                helperText={errors.price}
                placeholder="0.00"
                InputProps={{
                  startAdornment: <span>$</span>,
                }}
              />

              {/* Description Field */}
              <TextField
                name="description"
                value={newProduct.description}
                label="Description *"
                variant="outlined"
                multiline
                rows={4}
                fullWidth
                onChange={handleChange}
                error={!!errors.description}
                helperText={errors.description}
                placeholder="Describe your product..."
              />

              {/* Image URL Field */}
              <TextField
                name="image"
                value={newProduct.image}
                label="Image URL *"
                variant="outlined"
                fullWidth
                onChange={handleImageChange}
                error={!!errors.image}
                helperText={errors.image}
                placeholder="https://example.com/image.jpg"
                InputProps={{
                  startAdornment: <FaImage />,
                }}
              />

              {/* Image Preview */}
              <Box textAlign="center">
                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                  Image Preview
                </Typography>
                <Box
                  component="img"
                  src={imagePreview}
                  alt="Product preview"
                  sx={{
                    width: 200,
                    height: 200,
                    objectFit: 'cover',
                    border: '2px dashed #ccc',
                    borderRadius: 1,
                    p: 1,
                  }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x200?text=Invalid+Image+URL';
                  }}
                />
              </Box>

              {/* Rating Fields */}
              <Box display="flex" gap={2}>
                <TextField
                  name="rating.rate"
                  value={newProduct.rating.rate}
                  label="Rating *"
                  variant="outlined"
                  type="number"
                  fullWidth
                  onChange={handleChange}
                  error={!!errors.ratingRate}
                  helperText={errors.ratingRate}
                  placeholder="0.0"
                  inputProps={{
                    min: 0,
                    max: 5,
                    step: 0.1,
                  }}
                />
                <TextField
                  name="rating.count"
                  value={newProduct.rating.count}
                  label="Review Count *"
                  variant="outlined"
                  type="number"
                  fullWidth
                  onChange={handleChange}
                  error={!!errors.ratingCount}
                  helperText={errors.ratingCount}
                  placeholder="0"
                  inputProps={{
                    min: 0,
                  }}
                />
              </Box>

              {/* Action Buttons */}
              <Box display="flex" gap={2} mt={2}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={isSubmitting}
                  startIcon={<FaSave />}
                >
                  {isSubmitting ? "Adding Product..." : "Add Product"}
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  fullWidth
                  size="large"
                  onClick={resetForm}
                  startIcon={<FaTimes />}
                >
                  Reset Form
                </Button>
              </Box>

              {/* Form Tips */}
              <Box mt={2}>
                <Typography variant="caption" color="textSecondary">
                  <strong>Tips:</strong> All fields marked with * are required. 
                  The form will auto-save your progress as you type.
                </Typography>
              </Box>
            </Grid2>
          </Paper>
        </div>
      </div>
    </div>
  );
};
