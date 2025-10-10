import React from "react";
import { Card, Button } from "antd";
import FormWrap from "./components/FormWrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const BlogFormPage = ({ blogs, setBlogs, refetch }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state: editingBlog } = useLocation();

   const handleSave = (newBlog, isEditing) => {
    refetch?.();
    navigate("/main/blogs", { state: { newBlog, isEditing } });
  };

  return (
    <Card
      title={id ? "Edit Blog" : "Add a New Blog"}
      extra={<Button onClick={() => navigate("/main/blogs")}>Back</Button>}
    >
      <FormWrap
        onSave={handleSave}
        editingBlog={editingBlog}
        onCancelEdit={() => navigate("/main/blogs")}
      />
    </Card>
  );
};


export default BlogFormPage;
