import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  InputNumber,
  Button,
  Upload,
  Tabs,
  message,
  Row,
  Col,
  Select,
  Card,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import axios from "axios";
import { API_URL } from "../../../../shared/env";
import { usePost } from "../../../../hooks";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const { TabPane } = Tabs;

const RoomForm = ({ onSave }) => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();
  const { mutate, isPending } = usePost();
  const { state } = useLocation();
  const editingRoom = state?.room;
  const [isEdit] = useState(Boolean(id));
  const [activeTab, setActiveTab] = useState("uz");
  const [roomTypes, setRoomTypes] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [services, setServices] = useState([]);

  // 🧩 HTML teglarni tozalash helper
  const stripHtml = (html) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  };

  // 🔹 Select data olish
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomRes, buildRes, serviceRes] = await Promise.all([
          axios.get(`${API_URL}/room-types`),
          axios.get(`${API_URL}/buildings/get`),
          axios.get(`${API_URL}/services/get`),
        ]);
        setRoomTypes(roomRes.data?.result || []);
        setBuildings(buildRes.data?.result || []);
        setServices(serviceRes.data?.result || []);
      } catch (err) {
        console.error("API Error:", err);
        message.error("Ma'lumotlarni yuklashda xatolik!");
      }
    };
    fetchData();
  }, []);

  // 🔹 Edit form uchun ma’lumotlarni set qilish
  useEffect(() => {
    if (editingRoom) {
      const initialValues = {
        name: editingRoom.name,
        capacity_min: editingRoom.capacity_min,
        capacity_max: editingRoom.capacity_max,
        hourly_price: editingRoom.hourly_price,
        daily_price: editingRoom.daily_price,
        square: editingRoom.square,
        virtualization_link: editingRoom.virtualization_link,
        room_type_id: editingRoom.room_type_id,
        building_id: editingRoom.building_id,
        services_ids: editingRoom.Services?.map((s) => s.id) || [],
        description_uz: editingRoom.description_uz,
        description_ru: editingRoom.description_ru,
        description_en: editingRoom.description_en,
      };

      if (editingRoom.preview) {
        initialValues.preview = [
          {
            uid: "-1",
            name: "preview.jpg",
            status: "done",
            url: `${API_URL}${editingRoom.preview}`,
          },
        ];
      }

      if (
        editingRoom.gallery &&
        Array.isArray(editingRoom.gallery) &&
        editingRoom.gallery.length > 0
      ) {
        initialValues.gallery = editingRoom.gallery.map((img, i) => ({
          uid: `gallery-${i}`,
          name: `image-${i}.jpg`,
          status: "done",
          url: `${API_URL}${img.image || img}`,
          response: img.image || img,
        }));
      }

      form.setFieldsValue(initialValues);
    }
  }, [editingRoom, form]);

  // 🔹 Upload file limit va format
  const uploadProps = {
    beforeUpload: (file) => {
      const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
      if (!allowed.includes(file.type)) {
        message.error("Faqat PNG, JPG yoki WEBP formatga ruxsat berilgan!");
        return Upload.LIST_IGNORE;
      }
      return false;
    },
  };

  // 🔹 Submit
  const onFinish = async (values) => {
    // --- Description validation ---
    const langs = ["uz", "ru", "en"];
    for (let lang of langs) {
      const desc = values[`description_${lang}`];
      const cleanDesc = stripHtml(desc);
      if (!cleanDesc || cleanDesc.trim() === "") {
        setActiveTab(lang);
        message.warning(`Iltimos, description (${lang.toUpperCase()}) ni to'ldiring!`);
        return;
      }
    }

    const formData = new FormData();

    // --- Preview ---
    if (values.preview?.[0]) {
      const file = values.preview[0];
      if (file.originFileObj) {
        formData.append("preview", file.originFileObj);
      } else if (file.url) {
        const blob = await fetch(file.url).then((res) => res.blob());
        const existingFile = new File([blob], "existing-preview.jpg", {
          type: blob.type,
        });
        formData.append("preview", existingFile);
      }
    }

    // --- ✅ Gallery (edit/create bir xil formatda) ---
    if (values.gallery?.length) {
      for (const file of values.gallery) {
        if (file.originFileObj) {
          formData.append("gallery", file.originFileObj);
        } else if (file.url) {
          const blob = await fetch(file.url).then((res) => res.blob());
          const filename = file.name || `existing-${Date.now()}.jpg`;
          const existingFile = new File([blob], filename, { type: blob.type });
          formData.append("gallery", existingFile);
        }
      }
    }

    // --- Oddiy qiymatlar ---
    formData.append("name", values.name || "");
    formData.append("capacity_min", values.capacity_min || "");
    formData.append("capacity_max", values.capacity_max || "");
    formData.append("hourly_price", values.hourly_price || "");
    formData.append("daily_price", values.daily_price || "");
    formData.append("square", values.square || "");
    formData.append("virtualization_link", values.virtualization_link || "");
    formData.append("room_type_id", values.room_type_id || "");
    formData.append("building_id", values.building_id || "");

    langs.forEach((lang) => {
      formData.append(`description_${lang}`, values[`description_${lang}`] || "");
      formData.append(`ceo_title_${lang}`, "Famous Coworking Room");
      formData.append(`ceo_description_${lang}`, "Famous Coworking Room");
    });

    if (Array.isArray(values.services_ids) && values.services_ids.length > 0) {
      formData.append("services_ids", values.services_ids.join(","));
    }

    // --- Debug uchun ---
    console.log("FormData contents:");
    for (let [key, val] of formData.entries()) {
      console.log(key, val);
    }

    const token = localStorage.getItem("token");

    mutate(
      {
        url: isEdit ? `/rooms/${id}` : "/rooms",
        method: isEdit ? "PATCH" : "POST",
        data: formData,
        config: {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      },
      {
        onSuccess: (data) => {
          message.success(
            isEdit ? "Room yangilandi!" : "Room muvaffaqiyatli saqlandi!"
          );
          form.resetFields();
          onSave?.(data?.result);
          navigate("/main/rooms");
        },
        onError: (error) => {
          console.error("Submit error:", error);
          message.error("Saqlashda xatolik yuz berdi!");
        },
      }
    );
  };

  return (
    <Card title={isEdit ? "Edit Room" : "Create Room"}>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        {/* Preview */}
        <Form.Item
          name="preview"
          label="Preview Image"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
        >
          <Upload listType="picture-card" maxCount={1} {...uploadProps}>
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        {/* Gallery */}
        <Form.Item
          name="gallery"
          label="Gallery"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
        >
          <Upload listType="picture-card" multiple {...uploadProps}>
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        {/* Basic Info */}
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
              <Input placeholder="Premium Event Zone" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="capacity_min"
              label="Min Capacity"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="capacity_max"
              label="Max Capacity"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="hourly_price"
              label="Hourly Price"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="daily_price"
              label="Daily Price"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="square"
              label="Square (m²)"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="virtualization_link" label="Virtualization Link">
          <Input placeholder="https://aaa.com/afsdfsad" />
        </Form.Item>

        {/* Description Tabs */}
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {["uz", "ru", "en"].map((lang) => (
            <TabPane tab={lang.toUpperCase()} key={lang}>
              <Form.Item
                name={`description_${lang}`}
                label={`Description (${lang})`}
              >
                <ReactQuill
                  theme="snow"
                  style={{ height: 150, width: "100%", display: "inline-block" }}
                />
              </Form.Item>
            </TabPane>
          ))}
        </Tabs>

        {/* Selects */}
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="room_type_id"
              label="Room Type"
              rules={[{ required: true }]}
            >
              <Select
                placeholder="Tanlang"
                options={roomTypes.map((r) => ({ label: r.name, value: r.id }))}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="building_id"
              label="Building"
              rules={[{ required: true }]}
            >
              <Select
                placeholder="Tanlang"
                options={buildings.map((b) => ({ label: b.name, value: b.id }))}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="services_ids"
              label="Services"
              rules={[{ required: true }]}
            >
              <Select
                mode="multiple"
                placeholder="Tanlang"
                options={services.map((s) => ({
                  label: s.name_uz,
                  value: s.id,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" htmlType="submit" loading={isPending}>
          {isEdit ? "Update" : "Add"}
        </Button>
        <Button style={{ marginLeft: 8 }} onClick={() => navigate("/main/rooms")}>
          Cancel
        </Button>
      </Form>
    </Card>
  );
};

export default RoomForm;






// import React, { useEffect, useState } from "react";
// import {
//   Form,
//   Input,
//   InputNumber,
//   Button,
//   Upload,
//   Tabs,
//   message,
//   Row,
//   Col,
//   Select,
//   Card,
// } from "antd";
// import { PlusOutlined } from "@ant-design/icons";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import axios from "axios";
// import { API_URL } from "../../../../shared/env";
// import { usePost } from "../../../../hooks";
// import { useLocation, useNavigate, useParams } from "react-router-dom";

// const { TabPane } = Tabs;

// const RoomForm = ({ onSave }) => {
//   const [form] = Form.useForm();
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { mutate, isPending } = usePost();
//   const { state } = useLocation();
//   const editingRoom = state?.room;
//   const [isEdit] = useState(Boolean(id));
//   const [activeTab, setActiveTab] = useState("uz");
//   const [roomTypes, setRoomTypes] = useState([]);
//   const [buildings, setBuildings] = useState([]);
//   const [services, setServices] = useState([]);

//   // Select get data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [roomRes, buildRes, serviceRes] = await Promise.all([
//           axios.get(`${API_URL}/room-types`),
//           axios.get(`${API_URL}/buildings/get`),
//           axios.get(`${API_URL}/services/get`),
//         ]);
//         setRoomTypes(roomRes.data?.result || []);
//         setBuildings(buildRes.data?.result || []);
//         setServices(serviceRes.data?.result || []);
//       } catch (err) {
//         console.error("API Error:", err);
//         message.error("Ma'lumotlarni yuklashda xatolik!");
//       }
//     };
//     fetchData();
//   }, []);

//   // Edit form
//   useEffect(() => {
//     if (editingRoom) {
//       const initialValues = {
//         name: editingRoom.name,
//         capacity_min: editingRoom.capacity_min,
//         capacity_max: editingRoom.capacity_max,
//         hourly_price: editingRoom.hourly_price,
//         daily_price: editingRoom.daily_price,
//         square: editingRoom.square,
//         virtualization_link: editingRoom.virtualization_link,
//         room_type_id: editingRoom.room_type_id,
//         building_id: editingRoom.building_id,
//         services_ids: editingRoom.Services?.map((s) => s.id) || [],
//         description_uz: editingRoom.description_uz,
//         description_ru: editingRoom.description_ru,
//         description_en: editingRoom.description_en,
//       };

//       // Preview ni alohida set qilish
//       if (editingRoom.preview) {
//         initialValues.preview = [
//           {
//             uid: "-1",
//             name: "preview.jpg",
//             status: "done",
//             url: `${API_URL}${editingRoom.preview}`,
//           },
//         ];
//       }

//       // Gallery ni alohida set qilish va tekshirish
//       if (editingRoom.gallery && Array.isArray(editingRoom.gallery) && editingRoom.gallery.length > 0) {
//         initialValues.gallery = editingRoom.gallery.map((img, i) => ({
//           uid: `gallery-${i}`,
//           name: `image-${i}.jpg`,
//           status: "done",
//           url: `${API_URL}${img.image || img}`,
//           response: img.image || img, // Original path saqlanadi
//         }));
//       }

//       form.setFieldsValue(initialValues);
//     }
//   }, [editingRoom, form]);

//   // Upload
//   const uploadProps = {
//     beforeUpload: (file) => {
//       const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
//       if (!allowed.includes(file.type)) {
//         message.error("Faqat PNG, JPG yoki WEBP formatga ruxsat berilgan!");
//         return Upload.LIST_IGNORE;
//       }
//       return false;
//     },
//   };

//   // Submit
//   const onFinish = async (values) => {
//     const langs = ["uz", "ru", "en"];
//     for (let lang of langs) {
//       const desc = values[`description_${lang}`];
//       if (!desc || desc.trim() === "" || desc === "<p><br></p>") {
//         setActiveTab(lang);
//         message.warning(
//           `Iltimos, description (${lang.toUpperCase()}) ni to'ldiring!`
//         );
//         return;
//       }
//     }

//     const formData = new FormData();

//     // Preview
//     if (values.preview && values.preview.length > 0) {
//       const file = values.preview[0];
//       if (file.originFileObj) {
//         // Yangi file yuklangan
//         formData.append("preview", file.originFileObj);
//       } else if (file.url) {
//         // Mavjud file (edit)
//         formData.append("preview", file.url.replace(API_URL, ""));
//       }
//     }

//     // Gallery - to'g'rilangan qism
//     if (values.gallery && Array.isArray(values.gallery) && values.gallery.length > 0) {
//       values.gallery.forEach((file) => {
//         if (file.originFileObj) {
//           // Yangi yuklangan rasm
//           formData.append("gallery", file.originFileObj);
//         } else if (file.url) {
//           // Mavjud rasm (edit)
//           const cleanPath = file.url.replace(API_URL, "");
//           formData.append("gallery", cleanPath);
//         } else if (file.response) {
//           // Agar response mavjud bo'lsa
//           formData.append("gallery", file.response);
//         }
//       });
//     }

//     // Oddiy qiymatlar
//     formData.append("name", values.name || "");
//     formData.append("capacity_min", values.capacity_min || "");
//     formData.append("capacity_max", values.capacity_max || "");
//     formData.append("hourly_price", values.hourly_price || "");
//     formData.append("daily_price", values.daily_price || "");
//     formData.append("square", values.square || "");
//     formData.append("virtualization_link", values.virtualization_link || "");
//     formData.append("room_type_id", values.room_type_id || "");
//     formData.append("building_id", values.building_id || "");

//     langs.forEach((lang) => {
//       formData.append(
//         `description_${lang}`,
//         values[`description_${lang}`] || ""
//       );
//       formData.append(`ceo_title_${lang}`, "Famous Coworking Room");
//       formData.append(`ceo_description_${lang}`, "Famous Coworking Room");
//     });

//     if (Array.isArray(values.services_ids) && values.services_ids.length > 0) {
//       formData.append("services_ids", values.services_ids.join(","));
//     }

//     const token = localStorage.getItem("token");

//     // Debug uchun - FormData ni ko'rish
//     console.log("FormData contents:");
//     for (let pair of formData.entries()) {
//       console.log(pair[0], pair[1]);
//     }

//     mutate(
//       {
//         url: isEdit ? `/rooms/${id}` : "/rooms",
//         method: isEdit ? "PATCH" : "POST",
//         data: formData,
//         config: {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         },
//       },
//       {
//         onSuccess: (data) => {
//           message.success(
//             isEdit ? "Room yangilandi!" : "Room muvaffaqiyatli saqlandi!"
//           );
//           form.resetFields();
//           onSave?.(data?.result);
//           navigate("/main/rooms");
//         },
//         onError: (error) => {
//           console.error("Submit error:", error);
//           message.error("Saqlashda xatolik yuz berdi!");
//         },
//       }
//     );
//   };

//   return (
//     <Card title={isEdit ? "Edit Room" : "Create Room"}>
//       <Form layout="vertical" form={form} onFinish={onFinish}>
//         {/* Preview */}
//         <Form.Item
//           name="preview"
//           label="Preview Image"
//           valuePropName="fileList"
//           getValueFromEvent={(e) => {
//             if (Array.isArray(e)) {
//               return e;
//             }
//             return e?.fileList;
//           }}
//         >
//           <Upload listType="picture-card" maxCount={1} {...uploadProps}>
//             <div>
//               <PlusOutlined />
//               <div style={{ marginTop: 8 }}>Upload</div>
//             </div>
//           </Upload>
//         </Form.Item>

//         {/* Gallery */}
//         <Form.Item
//           name="gallery"
//           label="Gallery"
//           valuePropName="fileList"
//           getValueFromEvent={(e) => {
//             if (Array.isArray(e)) {
//               return e;
//             }
//             return e?.fileList;
//           }}
//         >
//           <Upload listType="picture-card" multiple {...uploadProps}>
//             <div>
//               <PlusOutlined />
//               <div style={{ marginTop: 8 }}>Upload</div>
//             </div>
//           </Upload>
//         </Form.Item>

//         {/* Basic Info */}
//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item name="name" label="Name" rules={[{ required: true }]}>
//               <Input placeholder="Premium Event Zone" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="capacity_min"
//               label="Min Capacity"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="capacity_max"
//               label="Max Capacity"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item
//               name="hourly_price"
//               label="Hourly Price"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="daily_price"
//               label="Daily Price"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="square"
//               label="Square (m²)"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Form.Item name="virtualization_link" label="Virtualization Link">
//           <Input placeholder="https://aaa.com/afsdfsad" />
//         </Form.Item>

//         {/* Description Tabs */}
//         <Tabs activeKey={activeTab} onChange={setActiveTab}>
//           {["uz", "ru", "en"].map((lang) => (
//             <TabPane tab={lang.toUpperCase()} key={lang}>
//               <Form.Item
//                 name={`description_${lang}`}
//                 label={`Description (${lang})`}
//               >
//                 <ReactQuill
//                   theme="snow"
//                   style={{
//                     height: 150,
//                     width: "100%",
//                     display: "inline-block",
//                   }}
//                 />
//               </Form.Item>
//             </TabPane>
//           ))}
//         </Tabs>

//         {/* Selects */}
//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item
//               name="room_type_id"
//               label="Room Type"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 placeholder="Tanlang"
//                 options={roomTypes.map((r) => ({ label: r.name, value: r.id }))}
//               />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="building_id"
//               label="Building"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 placeholder="Tanlang"
//                 options={buildings.map((b) => ({ label: b.name, value: b.id }))}
//               />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="services_ids"
//               label="Services"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 mode="multiple"
//                 placeholder="Tanlang"
//                 options={services.map((s) => ({
//                   label: s.name_uz,
//                   value: s.id,
//                 }))}
//               />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Button type="primary" htmlType="submit" loading={isPending}>
//           {isEdit ? "Update" : "Add"}
//         </Button>
//         <Button
//           style={{ marginLeft: 8 }}
//           onClick={() => navigate("/main/rooms")}
//         >
//           Cancel
//         </Button>
//       </Form>
//     </Card>
//   );
// };

// export default RoomForm;







// import React, { useEffect, useState } from "react";
// import {
//   Form,
//   Input,
//   InputNumber,
//   Button,
//   Upload,
//   Tabs,
//   message,
//   Row,
//   Col,
//   Select,
//   Card,
//   Typography,
// } from "antd";
// import { PlusOutlined } from "@ant-design/icons";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import axios from "axios";
// import { API_URL } from "../../../../shared/env";
// import { usePost } from "../../../../hooks";
// import { useLocation, useNavigate, useParams } from "react-router-dom";

// const { TabPane } = Tabs;

// const RoomForm = ({ onSave }) => {
//   const [form] = Form.useForm();
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { mutate, isPending } = usePost();
//   const { state } = useLocation();
//   const editingRoom = state?.room;
//   const [isEdit] = useState(Boolean(id));
//   const [activeTab, setActiveTab] = useState("uz");
//   const [roomTypes, setRoomTypes] = useState([]);
//   const [buildings, setBuildings] = useState([]);
//   const [services, setServices] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [roomRes, buildRes, serviceRes] = await Promise.all([
//           axios.get(`${API_URL}/room-types`),
//           axios.get(`${API_URL}/buildings/get`),
//           axios.get(`${API_URL}/services/get`),
//         ]);
//         setRoomTypes(roomRes.data?.result || []);
//         setBuildings(buildRes.data?.result || []);
//         setServices(serviceRes.data?.result || []);
//       } catch (err) {
//         console.error("API Error:", err);
//         message.error("Ma'lumotlarni yuklashda xatolik!");
//       }
//     };
//     fetchData();
//   }, []);

//   const uploadProps = {
//     beforeUpload: (file) => {
//       const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
//       if (!allowed.includes(file.type)) {
//         message.error("Faqat PNG, JPG yoki WEBP formatga ruxsat berilgan!");
//         return Upload.LIST_IGNORE;
//       }
//       return false;
//     },
//   };

//   const onFinish = (values) => {
//     const formData = new FormData();

//     if (values.preview?.length > 0 && values.preview[0].originFileObj) {
//       formData.append("preview", values.preview[0].originFileObj);
//     }

//     if (Array.isArray(values.gallery) && values.gallery.length > 0) {
//       values.gallery.forEach((file) => {
//         if (file.originFileObj) {
//           formData.append("gallery", file.originFileObj);
//         }
//       });
//     }

//     formData.append("name", values.name || "");
//     formData.append("capacity_min", values.capacity_min || "");
//     formData.append("capacity_max", values.capacity_max || "");
//     formData.append("hourly_price", values.hourly_price || "");
//     formData.append("daily_price", values.daily_price || "");
//     formData.append("square", values.square || "");
//     formData.append("virtualization_link", values.virtualization_link || "");
//     formData.append("room_type_id", values.room_type_id || "");

//     formData.append("building_id", values.building_id || "");

//     ["uz", "ru", "en"].forEach((lang) => {
//       formData.append(
//         `description_${lang}`,
//         values[`description_${lang}`] || ""
//       );
//       formData.append(
//         `ceo_title_${lang}`,
//         values[`ceo_title_${lang}`] || "Famous Coworking Room"
//       );
//       formData.append(
//         `ceo_description_${lang}`,
//         values[`ceo_description_${lang}`] || "Famous Coworking Room"
//       );
//     });

//     if (Array.isArray(values.services_ids)) {
//       formData.append("services_ids", values.services_ids.join(","));
//     }

//     for (let [key, val] of formData.entries()) {
//       console.log(`${key}:`, val);
//     }

//     const token = localStorage.getItem("token");

//     mutate(
//       {
//         url: isEdit ? `/rooms/${id}` : "/rooms",
//         method: isEdit ? "PATCH" : "POST",
//         data: formData,
//         config: {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         },
//       },
//       {
//         onSuccess: (data) => {
//           message.success("Room muvaffaqiyatli saqlandi!");
//           form.resetFields();
//           onSave?.(data?.result);
//           navigate("/main/rooms");
//         },
//         onError: () => {
//           message.error("Saqlashda xatolik yuz berdi!");
//         },
//       }
//     );
//   };

//   return (
//     <Card title={isEdit ? "Edit Room" : "Create Room"}>
//       <Form layout="vertical" form={form} onFinish={onFinish}>
//         <Form.Item
//           name="preview"
//           label="Preview Image"
//           valuePropName="fileList"
//           getValueFromEvent={(e) => e?.fileList}
//           rules={[
//             { required: !editingRoom, message: "Preview image majburiy!" },
//           ]}
//         >
//           <Upload listType="picture-card" maxCount={1} {...uploadProps}>
//             <div>
//               <PlusOutlined />
//               <div style={{ marginTop: 8 }}>Upload</div>
//             </div>
//           </Upload>
//         </Form.Item>

//         <Form.Item
//           name="gallery"
//           label="Gallery"
//           valuePropName="fileList"
//           getValueFromEvent={(e) => e?.fileList}
//           rules={[
//             { required: !editingRoom, message: "Gallery image majburiy!" },
//           ]}
//         >
//           <Upload listType="picture-card" multiple {...uploadProps}>
//             <div>
//               <PlusOutlined />
//               <div style={{ marginTop: 8 }}>Upload</div>
//             </div>
//           </Upload>
//         </Form.Item>

//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item name="name" label="Name" rules={[{ required: true }]}>
//               <Input placeholder="Premium Event Zone" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="capacity_min"
//               label="Min Capacity"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="capacity_max"
//               label="Max Capacity"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item
//               name="hourly_price"
//               label="Hourly Price"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="daily_price"
//               label="Daily Price"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="square"
//               label="Square (m²)"
//               rules={[{ required: true }]}
//             >
//               <InputNumber min={1} style={{ width: "100%" }} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Form.Item name="virtualization_link" label="Virtualization Link">
//           <Input placeholder="https://aaa.com/afsdfsad" />
//         </Form.Item>

//         <Tabs activeKey={activeTab} onChange={setActiveTab}>
//           {["uz", "ru", "en"].map((lang) => (
//             <TabPane tab={lang.toUpperCase()} key={lang}>
//               <Form.Item
//                 name={`description_${lang}`}
//                 label={`Description (${lang})`}
//                 rules={[{ required: true }]}
//               >
//                 <ReactQuill
//                   theme="snow"
//                   style={{
//                     height: 150,
//                     width: "100%",
//                     display: "inline-block",
//                   }}
//                 />
//               </Form.Item>
//             </TabPane>
//           ))}
//         </Tabs>

//         <Row gutter={16}>
//           <Col span={8}>
//             <Form.Item
//               name="room_type_id"
//               label="Room Type"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 placeholder="Tanlang"
//                 options={roomTypes.map((r) => ({ label: r.name, value: r.id }))}
//               />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="building_id"
//               label="Building"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 placeholder="Tanlang"
//                 options={buildings.map((b) => ({ label: b.name, value: b.id }))}
//               />
//             </Form.Item>
//           </Col>
//           <Col span={8}>
//             <Form.Item
//               name="services_ids"
//               label="Services"
//               rules={[{ required: true }]}
//             >
//               <Select
//                 mode="multiple"
//                 placeholder="Tanlang"
//                 options={services.map((s) => ({
//                   label: s.name_uz,
//                   value: s.id,
//                 }))}
//               />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Button type="primary" htmlType="submit" loading={isPending}>
//           {isEdit ? "Update" : "Add"}
//         </Button>
//         <Button
//           style={{ marginLeft: 8 }}
//           onClick={() => navigate("/main/rooms")}
//         >
//           Cancel
//         </Button>
//       </Form>
//     </Card>
//   );
// };

// export default RoomForm;
