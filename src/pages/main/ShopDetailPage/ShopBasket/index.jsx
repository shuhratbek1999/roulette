// import React, { useState } from "react";
// import { Card, Select } from "antd";
// import "./index.style.scss";

// const { Option } = Select;

// const products = [
//   {
//     id: 1,
//     city: "Барнаул",
//     district: "Индустриальный район",
//     type: "Прикол",
//     description: "Левина про на Павловском 🌟 Очень вкусное классное печенье бомба прям",
//     weight: "3.0г",
//     price: "799₽",
//   },
//   {
//     id: 2,
//     city: "Барнаул",
//     district: "Индустриальный район",
//     type: "Прикол",
//     description: "Левина про на Павловском 🌟 Очень вкусное классное печенье бомба прям",
//     weight: "3.0г",
//     price: "799₽",
//   },
//   // boshqa productlar...
// ];

// const ShopBasket = () => {
//   const [tab, setTab] = useState("instant");
//   const [city, setCity] = useState("");
//   const [district, setDistrict] = useState("");

//   const filteredProducts = products.filter(
//     (p) =>
//       (city ? p.city === city : true) &&
//       (district ? p.district === district : true)
//   );

//   return (
//     <Card className="content_card shop_basket_card">
//       <div className="shop_basket">
//         {/* Tabs */}
//         <div className="tabs">
//           <button
//             className={tab === "instant" ? "active" : ""}
//             onClick={() => setTab("instant")}
//           >
//             Моментальный
//           </button>
//           <button
//             className={tab === "preorder" ? "active" : ""}
//             onClick={() => setTab("preorder")}
//           >
//             Предзаказ
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="filters">
//           <Select
//             placeholder="Город"
//             value={city}
//             onChange={(value) => setCity(value)}
//             className="select"
//           >
//             <Option value="Барнаул">Барнаул</Option>
//             <Option value="Москва">Москва</Option>
//           </Select>

//           <Select
//             placeholder="Любой район"
//             value={district}
//             onChange={(value) => setDistrict(value)}
//             className="select"
//           >
//             <Option value="Индустриальный район">Индустриальный район</Option>
//             <Option value="Центральный район">Центральный район</Option>
//           </Select>
//         </div>

//         {/* Product List */}
//         <div className="product_list">
//           {filteredProducts.map((product) => (
//             <div className="product_card" key={product.id}>
//               <div className="product_info">
//                 <h3>{product.city} ({product.district}): {product.description}</h3>
//                 <div className="product_meta">
//                   <span>{product.city}</span>
//                   <span>{product.district}</span>
//                   <span>{product.type}</span>
//                 </div>
//               </div>
//               <div className="product_action">
//                 <span className="weight">{product.weight}</span>
//                 <button className="add_to_cart">{product.price}</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </Card>
//   );
// };

// export default ShopBasket;







import React from "react";
import "./index.style.scss";
import { Card } from "antd";

const ShopBasket = () => {
  return (
    <Card className="content_card">
      <div className="shop_basket">
        
      </div>
    </Card>
  );
};

export default ShopBasket;
