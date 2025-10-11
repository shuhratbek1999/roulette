import React from "react";
import { Card, Button } from "antd";
import FormWrap from "./components/FormWrap";
import { useNavigate, useParams, useLocation } from "react-router-dom";

const BlogFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();

  const editingBlog = state?.blog || null;
  const refetch = state?.refetch;

  const handleSave = () => {
    refetch?.();
    navigate("/main/blogs");
  };

  return (
    <Card
      title={id ? "Edit Blog" : "Add Blog"}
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











// import React from "react";
// import { Card, Button } from "antd";
// import FormWrap from "./components/FormWrap";
// import { useNavigate, useParams, useLocation } from "react-router-dom";

// const BlogFormPage = ({ refetch }) => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { state: editingBlog } = useLocation();

//   const handleSave = (newBlog, isEditing, refetch) => {
//     refetch?.();
//     navigate("/main/blogs");
//   };

//   return (
//     <Card
//       title={id ? "Edit Blog" : "Add a New Blog"}
//       extra={<Button onClick={() => navigate("/main/blogs")}>Back</Button>}
//     >
//       <FormWrap
//         onSave={handleSave}
//         editingBlog={editingBlog}
//         onCancelEdit={() => navigate("/main/blogs")}
//       />
//     </Card>
//   );
// };

// export default BlogFormPage;