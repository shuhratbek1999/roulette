import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import BlogList from "./components/BlogList";
import { useNavigate, useLocation } from "react-router-dom";

const BlogsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.state?.newBlog) {
      const { newBlog, isEditing } = location.state;

      setBlogs((prev) => {
        if (isEditing) {
          return prev.map((b) => (b.id === newBlog.id ? newBlog : b));
        } else {
          const exists = prev.some((b) => b.id === newBlog.id);
          return exists ? prev : [...prev, newBlog];
        }
      });

      navigate("/main/blogs", { replace: true }); 
    }
  }, [location.state, navigate]);

  const handleDelete = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    message.success("Blog successfully deleted!");
  };

  return (
    <div>
      <Card
        title="List of blogs"
        extra={
          <Button type="primary" onClick={() => navigate("/main/blogs/new")}>
            Add New Blog
          </Button>
        }
      >
        <BlogList
          blogs={blogs}
          onEdit={(blog) => navigate(`/main/blogs/edit/${blog.id}`, { state: blog })}
          onDelete={handleDelete}
        />
      </Card>
    </div>
  );
};

export default BlogsPage;
