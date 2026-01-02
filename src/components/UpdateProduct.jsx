import React, { useEffect, useState } from 'react';
import { Paper, Typography, Grid, TextField, Button } from '@mui/material';
import { useParams } from 'react-router-dom';
import axios from "axios";

const UpdateProduct = () => {
  const paperStyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };

  const [update, setUpdate] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setUpdate(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { value, name } = e.target;
    if (name.includes("rating.")) {
      const fieldName = name.split("rating.")[1];
      setUpdate((prev) => ({
        ...prev,
        rating: {
          ...prev.rating,
          [fieldName]: value,
        },
      }));
    } else {
      setUpdate((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    // FakeStore API doesn't support PUT, so we'll simulate success
    // In a real application, you would make a PUT request here
    alert("Product form updated successfully! (Note: FakeStore API is read-only)");
  };

  if (update === null) {
    return <div>Loading...</div>;
  }

  return (
    <Paper elevation={20} style={paperStyle}>
      <Typography variant="h5" textAlign="center">
        Update Product
      </Typography>
      <Grid
        component="form"
        style={{ display: "grid", gap: "20px" }}
        onSubmit={handleAdd}
      >
        <TextField
          value={update.title}
          name="title"
          label="Title"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <TextField
          name="category"
          value={update.category}
          label="Category"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              name="rating.rate"
              value={update.rating.rate}
              type="number"
              label="Rate"
              variant="outlined"
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              name="rating.count"
              value={update.rating.count}
              type="number"
              label="Count"
              variant="outlined"
              onChange={handleChange}
            />
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" fullWidth>
          Save
        </Button>
      </Grid>
    </Paper>
  );
};

export default UpdateProduct;