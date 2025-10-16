import React from "react";
import { Row, Col, Input, DatePicker, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";

const { RangePicker } = DatePicker;

const BookingFilters = ({ onFilter, rooms }) => {
  const [form, setForm] = React.useState({
    search: "",
    dateRange: [],
    room: null,
    status: null,
    payment: null,
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onFilter?.(form);
  };

  const handleReset = () => {
    const reset = {
      search: "",
      dateRange: [],
      room: null,
      status: null,
      payment: null,
    };
    setForm(reset);
    onFilter?.(reset);
  };

  return (
    <div className="booking-filters">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Search by company or client"
            prefix={<SearchOutlined />}
            value={form.search}
            onChange={(e) => handleChange("search", e.target.value)}
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <RangePicker
            style={{ width: "100%" }}
            onChange={(val) => handleChange("dateRange", val)}
            value={form.dateRange}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Hall"
            style={{ width: "100%" }}
            value={form.room}
            onChange={(val) => handleChange("room", val)}
            options={rooms?.map((r) => ({
              label: r.name,
              value: r.id,
            }))}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Status"
            style={{ width: "100%" }}
            value={form.status}
            onChange={(val) => handleChange("status", val)}
            options={[
              { label: "New", value: "new" },
              { label: "Active", value: "active" },
              { label: "Archive", value: "archive" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Payment"
            style={{ width: "100%" }}
            value={form.payment}
            onChange={(val) => handleChange("payment", val)}
            options={[
              { label: "Paid", value: "paid" },
              { label: "Partially", value: "partial" },
              { label: "Debt", value: "debt" },
            ]}
          />
        </Col>
      </Row>

      <div className="filters-actions" style={{ marginTop: 16 }}>
        <Button type="primary" onClick={handleApply}>
          Apply
        </Button>
        <Button
          style={{ marginLeft: 8 }}
          icon={<ReloadOutlined />}
          onClick={handleReset}
        >
          Reset
        </Button>
      </div>
    </div>
  );
};

export default BookingFilters;





// import React from "react";
// import { Row, Col, Input, DatePicker, Select, Button } from "antd";
// import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";

// const { RangePicker } = DatePicker;

// const BookingFilters = ({ onFilter }) => {
//   const [form, setForm] = React.useState({
//     search: "",
//     dateRange: [],
//     room: null,
//     status: null,
//     payment: null,
//   });

//   const handleChange = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleApply = () => {
//     if (onFilter) onFilter(form);
//   };

//   const handleReset = () => {
//     const resetForm = {
//       search: "",
//       dateRange: [],
//       room: null,
//       status: null,
//       payment: null,
//     };
//     setForm(resetForm);
//     if (onFilter) onFilter(resetForm);
//   };

//   return (
//     <div className="booking-filters">
//       <Row gutter={[16, 16]}>
//         <Col xs={24} sm={12} md={6}>
//           <Input
//             placeholder="Search by company or client"
//             prefix={<SearchOutlined />}
//             value={form.search}
//             onChange={(e) => handleChange("search", e.target.value)}
//           />
//         </Col>
//         <Col xs={24} sm={12} md={6}>
//           <DatePicker style={{ width: "100%" }} onChange={(val) => handleChange("dateRange", val)} value={form.dateRange} />
//         </Col>
//         <Col xs={24} sm={12} md={4}>
//           <Select
//             placeholder="Hall"
//             style={{ width: "100%" }}
//             value={form.room}
//             onChange={(val) => handleChange("room", val)}
//             options={[
//               { label: "Building A", value: "A" },
//               { label: "Building B", value: "B" },
//             ]}
//           />
//         </Col>
//         <Col xs={24} sm={12} md={4}>
//           <Select
//             placeholder="Status"
//             style={{ width: "100%" }}
//             value={form.status}
//             onChange={(val) => handleChange("status", val)}
//             options={[
//               { label: "New", value: "new" },
//               { label: "Active", value: "active" },
//               { label: "Archive", value: "arxiv" },
//             ]}
//           />
//         </Col>
//         <Col xs={24} sm={12} md={4}>
//           <Select
//             placeholder="Payment"
//             style={{ width: "100%" }}
//             value={form.payment}
//             onChange={(val) => handleChange("payment", val)}
//             options={[
//               { label: "Paid", value: "paid" },
//               { label: "Partially", value: "partial" },
//               { label: "Debt", value: "debt" },
//             ]}
//           />
//         </Col>
//       </Row>

//       <div className="filters-actions" style={{ marginTop: 16 }}>
//         <Button type="primary" onClick={handleApply}>
//           Apply
//         </Button>
//         <Button
//           style={{ marginLeft: 8 }}
//           icon={<ReloadOutlined />}
//           onClick={handleReset}
//         >
//           Reset
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default BookingFilters;
