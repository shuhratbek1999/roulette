import React, { useState, useEffect } from "react";
import { Modal, Input, Form } from "antd";
import { YoutubeOutlined } from "@ant-design/icons";

const ModalForm = ({ open, onCancel, onSubmit, loading, editData }) => {
  const [link, setLink] = useState("");

  useEffect(() => {
    if (editData) setLink(editData.youtube_link || "");
    else setLink("");
  }, [editData, open]);

  const handleOk = () => {
    onSubmit(link);
  };

  return (
    <Modal
      title={editData ? "Edit Review" : "Add Review"}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText={editData ? "Save Changes" : "Add Review"}
      confirmLoading={loading}
      destroyOnClose
    >
      <Form layout="vertical">
        <Form.Item
          label="YouTube Link"
          required
          tooltip="Paste a valid YouTube URL (example: https://www.youtube.com/watch?v=...)"
        >
          <Input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste YouTube link..."
            prefix={<YoutubeOutlined style={{ color: "#ff4d4f" }} />}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalForm;









// import React, { useState, useEffect } from "react";
// import { Modal, Input, Form } from "antd";
// import { YoutubeOutlined } from "@ant-design/icons";

// const ModalForm = ({ open, onCancel, onSubmit, loading, editData }) => {
//   const [link, setLink] = useState("");

//   useEffect(() => {
//     if (editData) setLink(editData.youtube_link || "");
//     else setLink("");
//   }, [editData, open]);

//   const handleCancel = () => {
//     setLink(""); 
//     onCancel();
//   };

//   const handleOk = () => {
//     onSubmit(link);
//     setLink("");
//   };

//   return (
//     <Modal
//       title={editData ? "Edit Review" : "Add Review"}
//       open={open}
//       onCancel={handleCancel}
//       onOk={handleOk}
//       okText={editData ? "Save Changes" : "Add Review"}
//       confirmLoading={loading}
//       destroyOnClose
//     >
//       <Form layout="vertical">
//         <Form.Item
//           label="YouTube Link"
//           required
//           tooltip="Paste a valid YouTube URL or iframe link"
//         >
//           <Input
//             value={link}
//             onChange={(e) => setLink(e.target.value)}
//             placeholder="Paste YouTube link..."
//             prefix={<YoutubeOutlined style={{ color: "#ff4d4f" }} />}
//           />
//         </Form.Item>
//       </Form>
//     </Modal>
//   );
// };

// export default ModalForm;
