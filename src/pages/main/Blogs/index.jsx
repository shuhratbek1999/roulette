import React from "react";
import { Card, Button, message } from "antd";
import BlogList from "./components/TableList";
import { useNavigate } from "react-router-dom";
import Get from "../../../hooks/modules/getModule";

const BlogsPage = () => {
  const navigate = useNavigate();

  return (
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
        {({ items = [], isDataLoading, refetch }) => (
          <BlogList
            blogs={items}
            onEdit={(blog) =>
              navigate(`/main/blogs/edit/${blog.id}`, {
                state: { blog },
              })
            }
            refetch={refetch}
          />
        )}
      </Get>
    </Card>
  );
};

export default BlogsPage;








// import React, { useState } from "react";
// import { Card, Button, message } from "antd";
// import BlogList from "./components/TableList";
// import { useNavigate } from "react-router-dom";
// import Get from "../../../hooks/modules/getModule";

// const BlogsPage = () => {
//   const [blogs, setBlogs] = useState([]);
//   const navigate = useNavigate();

//   return (
//     <Card
//       style={{
//         borderRadius: "12px",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//         padding: "10px 0",
//       }}
//       title="List of blogs"
//       extra={
//         <Button type="primary" onClick={() => navigate("/main/blogs/new")}>
//           Add New Blog
//         </Button>
//       }
//     >
//       <Get name="blogs" url="/blogs" dataKey="result">
//         {({ items = [], isDataLoading, isDataEmpty, refetch }) => {
//           // Yangilangan holatda ma’lumotlarni saqlaymiz
//           setBlogs(items);

//           return (
//             <BlogList
//               blogs={items}
//               onEdit={(blog) =>
//                 navigate(`/main/blogs/edit/${blog.id}`, { state: blog, refetch  })
//               }
//               onDelete={(id) => {
//                 message.success("Deleted successfully");
//                 refetch?.();
//               }}
//               refetch={refetch}
//             />
//           );
//         }}
//       </Get>
//     </Card>
//   );
// };

// export default BlogsPage;