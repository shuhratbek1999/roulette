import React, { useState } from "react";
import { Button, Row, Col, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";
import { usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";

const ReviewPage = () => {
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const { mutate, isPending } = usePost();
  const queryClient = useQueryClient();

  // ✅ YouTube link validatsiya
  const isValidYouTubeLink = (link) => {
    if (!link) return false;
    return (
      link.includes("youtube.com/watch?v=") ||
      link.includes("youtu.be/") ||
      link.includes("youtube.com/embed/")
    );
  };

  // ✅ Modal yuborish
  const handleSubmit = (link) => {
    if (!link?.trim()) {
      return message.warning("Please enter a YouTube link");
    }

    if (!isValidYouTubeLink(link)) {
      return message.error("Invalid YouTube link! Must be from YouTube.");
    }

    const isEdit = Boolean(editingItem);

    mutate(
      {
        url: isEdit ? `/reviews/${editingItem.id}` : "/reviews",
        method: isEdit ? "PUT" : "POST",
        data: { youtube_link: link },
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Review updated!" : "Review added!");
          queryClient.invalidateQueries(["reviews"]);
          setOpen(false);
          setEditingItem(null);
        },
        onError: (err) => {
          console.error(err);
          message.error(err?.response?.data?.message || "Operation failed");
        },
      }
    );
  };

  return (
    <Card
      style={{
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: 10,
      }}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <h2 style={{ marginBottom: 0 }}>Reviews</h2>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingItem(null);
              setOpen(true);
            }}
          >
            Add review
          </Button>
        </Col>
      </Row>

      <TableList
        onEdit={(record) => {
          setEditingItem(record);
          setOpen(true);
        }}
      />

      <ModalForm
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmit}
        loading={isPending}
        editData={editingItem}
      />
    </Card>
  );
};

export default ReviewPage;









// import React, { useState } from "react";
// import { Button, Row, Col, Card, message } from "antd";
// import { PlusOutlined } from "@ant-design/icons";
// import { usePost } from "../../../hooks";
// import TableList from "./components/TableList";
// import ModalForm from "./components/ModalForm";

// const ReviewPage = () => {
//   const [open, setOpen] = useState(false);
//   const { mutate, isPending } = usePost();

//   // Modal ichidan yuboriladigan funksiya
//   const handleSubmit = (link) => {
//     if (!link?.trim()) {
//       message.warning("Please enter a YouTube link");
//       return;
//     }

//     mutate(
//       { url: "/reviews", method: "POST", data: { youtube_link: link } },
//       {
//         onSuccess: () => {
//           message.success("Review added successfully");
//           setOpen(false);
//         },
//         onError: (err) => {
//           message.error(err?.response?.data?.message || "Failed to add review");
//         },
//       }
//     );
//   };

//   return (
//     <Card
//       style={{
//         borderRadius: 12,
//         boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//         padding: 10,
//       }}
//     >
//       <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
//         <Col>
//           <h2 style={{ marginBottom: 0 }}>Reviews</h2>
//         </Col>
//         <Col>
//           <Button
//             type="primary"
//             icon={<PlusOutlined />}
//             onClick={() => setOpen(true)}
//           >
//             Add review
//           </Button>
//         </Col>
//       </Row>

//       <TableList />

//       {/* Modal form */}
//       <ModalForm
//         open={open}
//         onCancel={() => setOpen(false)}
//         onSubmit={handleSubmit}
//         loading={isPending}
//       />
//     </Card>
//   );
// };

// export default ReviewPage;
