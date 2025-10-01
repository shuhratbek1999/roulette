import React, { useState, useEffect } from "react";
import { Upload, Button, Typography, Row, Col, message, Popconfirm } from "antd";
import { PlusOutlined, DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import "./index.style.scss";

const { Title } = Typography;

export default function PartnersPage() {
  const [fileList, setFileList] = useState([]);
  const [partners, setPartners] = useState([]);


  const handleChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  // only allowed format
  const beforeUpload = (file) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      message.error("Only PNG, JPG, SVG or WEBP format is allowed!");
      return Upload.LIST_IGNORE;
    }
    return false;
  };

  const handleDelete = (id) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
    message.success("Image deleted!");
  };

  // Save button
  const handleSave = () => {
    if (fileList.length === 0) return;

    message.loading("Loading...", 1.5);

    setTimeout(() => {
      const newPartners = fileList.map((file, index) => ({
        id: Date.now() + index,
        logo: URL.createObjectURL(file.originFileObj), // backend URL o‘rniga vaqtincha preview
      }));

      setPartners((prev) => [...prev, ...newPartners]);
      setFileList([]); // ant-upload list clear

      message.success("Pictures saved!!");
    }, 1500);
  };

  return (
    <div className="partners-page">
      <Title level={2} className="page-title">
        Partner Companies
      </Title>

      {/* Upload zone */}
      <Upload.Dragger
        multiple
        fileList={fileList}
        listType="picture-card"
        onChange={handleChange}
        beforeUpload={beforeUpload}
        className="upload-zone"
      >
        {fileList.length < 8 && (
          <div>
            <PlusOutlined style={{ fontSize: "28px", color: "#4facfe" }} />
            <div style={{ marginTop: 8 }}>Upload</div>
          </div>
        )}
      </Upload.Dragger>

      {/* Action buttons */}
      <div className="actions">
        <Button
          type="primary"
          icon={<UploadOutlined />}
          disabled={fileList.length === 0}
          className="save-btn"
          onClick={handleSave}
        >
          Saqlash
        </Button>
        <Button
          danger
          disabled={fileList.length === 0}
          onClick={() => setFileList([])}
          className="clear-btn"
        >
          Tozalash
        </Button>
      </div>

      {/* Partner logos grid */}
      <Title level={3} style={{ margin: "40px 0 20px" }}>
        Available Partners
      </Title>

      <Row gutter={[15, 15]}>
        {partners.map((partner) => (
          <Col xs={12} sm={8} md={6} xl={2} key={partner.id}>
            <div className="partner-card">
              <img src={partner.logo} alt="partner logo" />
              <Popconfirm
                title="Do you want to delete the picture?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => handleDelete(partner.id)}
              >
                <button className="delete-btn">
                  <DeleteOutlined />
                </button>
              </Popconfirm>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}









// import React, { useState, useEffect } from "react";
// import { Upload, Button, Typography, Row, Col, message, Popconfirm } from "antd";
// import { PlusOutlined, DeleteOutlined, UploadOutlined } from "@ant-design/icons";
// import "./index.style.scss";

// const { Title } = Typography;

// export default function PartnersPage() {
//   const [fileList, setFileList] = useState([]);
//   const [partners, setPartners] = useState([]);

//   useEffect(() => {
//     const fakeData = [
//       {
//         id: 1,
//         logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
//       },
//       {
//         id: 2,
//         logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
//       },
//       {
//         id: 3,
//         logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
//       },
//     ];
//     setPartners(fakeData);
//   }, []);

//   const handleChange = ({ fileList: newFileList }) => {
//     setFileList(newFileList);
//   };

//   // faqat ruxsat etilgan format
//   const beforeUpload = (file) => {
//     const allowedTypes = [
//       "image/png",
//       "image/jpeg",
//       "image/jpg",
//       "image/svg+xml",
//       "image/webp",
//     ];
//     if (!allowedTypes.includes(file.type)) {
//       message.error("Only PNG, JPG, SVG or WEBP format is allowed!");
//       return Upload.LIST_IGNORE;
//     }
//     return false;
//   };

//   const handleDelete = (id) => {
//     setPartners((prev) => prev.filter((p) => p.id !== id));
//     message.success("Rasm o‘chirildi!");
//   };

//   return (
//     <div className="partners-page">
//       <Title level={2} className="page-title">
//         Partner Companies
//       </Title>

//       {/* Upload zone */}
//       <Upload.Dragger
//         multiple
//         fileList={fileList}
//         listType="picture-card"
//         onChange={handleChange}
//         beforeUpload={beforeUpload}
//         className="upload-zone"
//       >
//         {fileList.length < 8 && (
//           <div>
//             <PlusOutlined style={{ fontSize: "28px", color: "#4facfe" }} />
//             <div style={{ marginTop: 8 }}>Upload</div>
//           </div>
//         )}
//       </Upload.Dragger>

//       {/* Action buttons */}
//       <div className="actions">
//         <Button
//           type="primary"
//           icon={<UploadOutlined />}
//           disabled={fileList.length === 0}
//           className="save-btn"
//         >
//           Saqlash
//         </Button>
//         <Button
//           danger
//           disabled={fileList.length === 0}
//           onClick={() => setFileList([])}
//           className="clear-btn"
//         >
//           Tozalash
//         </Button>
//       </div>

//       {/* Partner logos grid */}
//       <Title level={3} style={{ margin: "40px 0 20px" }}>
//         Available Partners
//       </Title>

//       <Row gutter={[20, 20]}>
//         {partners.map((partner) => (
//           <Col xs={12} sm={8} md={6} lg={3} key={partner.id}>
//             <div className="partner-card">
//               <img src={partner.logo} alt="partner logo" />
//               <Popconfirm
//                 title="Rasmni o‘chirmoqchimisiz?"
//                 okText="Ha"
//                 cancelText="Yo‘q"
//                 onConfirm={() => handleDelete(partner.id)}
//               >
//                 <button className="delete-btn">
//                   <DeleteOutlined />
//                 </button>
//               </Popconfirm>
//             </div>
//           </Col>
//         ))}
//       </Row>
//     </div>
//   );
// }
