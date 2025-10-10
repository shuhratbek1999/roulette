import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import BlogList from "./components/TableList";
import { useNavigate, useLocation } from "react-router-dom";
import Get from "../../../hooks/modules/getModule";
const BlogsPage = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setBlogs(blogs.filter((u) => u.id !== id));
    message.success("Deleted successfully");
    refetch?.();
  };

  return (
    <div>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
        title="List of blogs"
        extra={
          <Button type="primary" onClick={() => navigate("/main/blogs/new")}>
            Add New Blog
          </Button>
        }
      >
        <Get name="blogs" url="/blogs" dataKey="result">
          {({ items = [], isDataLoading, isDataEmpty, refetch }) => (
            <BlogList
              blogs={items}
              onEdit={(vacancy) =>
                navigate(`/main/blogs/edit/${vacancy.id}`, {
                  state: blogs,
                })
              }
              onDelete={(id) => {
                message.success("Deleted successfully");
                refetch?.();
              }}
              refetch={refetch}
            />
          )}
        </Get>
      </Card>
    </div>
  );
};

export default BlogsPage;
