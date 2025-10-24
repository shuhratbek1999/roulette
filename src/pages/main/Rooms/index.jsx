import { Card, Button } from "antd";
import CardList from "./components/CardsList";
import { useNavigate } from "react-router-dom";

const Rooms = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
        title="List of Rooms"
        extra={
          <Button type="primary" onClick={() => navigate("/main/rooms/form")}>
            Add New Room
          </Button>
        }
      >
        <CardList
          onEdit={(room) =>
            navigate(`/main/rooms/edit/${room.id}`, {
              state: { room },
            })
          }
        />
      </Card>
    </div>
  );
};

export default Rooms;

