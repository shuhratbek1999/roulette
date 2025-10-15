import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { message } from "antd";
import { usePost } from "../../../hooks";
import RoomForm from "./components/RoomForm";

const RoomFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const editingRoom = state?.room; 

  const { mutate: sendRequest, isPending } = usePost();

  const handleFinish = async (values) => {
    try {
      const formData = new FormData();

      // Agar rasm yuklangan bo‘lsa
      if (values.preview?.[0]?.originFileObj) {
        formData.append("preview", values.preview[0].originFileObj);
      }
      if (values.gallery?.[0]?.originFileObj) {
        formData.append("gallery", values.gallery[0].originFileObj);
      }

      // Agar gallery mavjud bo‘lsa
      if (values.gallery?.length) {
        values.gallery.forEach((file) => {
          formData.append("gallery", file.originFileObj);
        });
        console.log(values.gallery);
      }

      // Oddiy ma’lumotlar
      formData.append("name", values.name || "");
      formData.append("square", values.square || "");
      formData.append("capacity_min", values.capacity_min || 0);
      formData.append("capacity_max", values.capacity_max || 0);
      formData.append("hourly_price", values.hourly_price || 0);
      formData.append("daily_price", values.daily_price || 0);
      formData.append("virtualization_link", values.virtualization_link || "");
      formData.append("description_uz", values.description_uz || "");
      formData.append("description_ru", values.description_ru || "");
      formData.append("description_en", values.description_en || "");
      formData.append("ceo_title_uz", values.ceo_title_uz || "");
      formData.append("ceo_title_ru", values.ceo_title_ru || "");
      formData.append("ceo_title_en", values.ceo_title_en || "");
      formData.append("ceo_description_uz", values.ceo_description_uz || "");
      formData.append("ceo_description_ru", values.ceo_description_ru || "");
      formData.append("ceo_description_en", values.ceo_description_en || "");
      formData.append("building_id", values.building_id || "");
      formData.append("room_type_id", values.room_type_id || "");

      if (values.services_ids?.length) {
        formData.append("services_ids", values.services_ids.join(","));
      }

      const isEdit = !!id;

      await sendRequest({
        url: isEdit ? `/rooms/${id}` : "/rooms",
        method: isEdit ? "PATCH" : "POST",
        data: formData,
        requiresToken: true,
        onSuccess: () => {
          message.success(isEdit ? "Room updated!" : "Room created!");
          navigate("/main/rooms");
        },
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      message.error("Failed to submit form");
    }
  };

  return (
    <RoomForm
      onFinish={handleFinish}
      isEdit={!!id}
      editingRoom={editingRoom}
      isPending={isPending}
    />
  );
};

export default RoomFormPage;







// import React from "react";
// import { Card, Button } from "antd";
// import RoomForm from "./components/RoomForm";
// import { useLocation, useNavigate, useParams } from "react-router-dom";

// const RoomFormPage = (refetch) => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { state: editingRoom } = useLocation();

//   const handleSave = (newRoom, isEditing) => {
//     refetch?.();
//     navigate("/main/rooms", { state: { newRoom, isEditing } });
//   };

//   return (
//     <Card
//       title={id ? "Edit Hall" : "Add a New Hall"}
//       extra={<Button onClick={() => navigate("/main/rooms")}>Back</Button>}
//     >
//       <RoomForm
//         onSave={handleSave}
//         editingRoom={editingRoom} 
//         onCancelEdit={() => navigate("/main/rooms")}
//       />
//     </Card>
//   );
// };

// export default RoomFormPage;
