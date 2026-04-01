import { Button, Card, Col, Divider, List, message, Row, Space, Typography } from 'antd';
import { useMemo, useState } from 'react';
import { getDestinations, getItinerary, addToItinerary, removeFromItinerary, reorderItinerary } from '@/services/destinationService';
import { calculateBudget, calculateTravelTime, calculateVisitTime } from '@/utils/calculate';
import { ItineraryItem } from '@/models/destination';

const { Title, Text } = Typography;

const LichTrinh = () => {
  const [count, setCount] = useState(0);

  const destinations = useMemo(() => getDestinations(), [count]);
  const itinerary = useMemo(() => getItinerary(), [count]);

  const budgetSummary = useMemo(() => calculateBudget(itinerary), [itinerary]);
  const travelTime = useMemo(() => calculateTravelTime(itinerary), [itinerary]);
  const visitTime = useMemo(() => calculateVisitTime(itinerary), [itinerary]);

  const update = () => setCount((c) => c + 1);

  const handleAdd = (id: string) => {
    const item = destinations.find((d) => d.id === id);
    if (!item) return;
    addToItinerary(item);
    message.success(`Đã thêm ${item.name} vào lịch trình`);
    update();
  };

  const handleRemove = (id: string) => {
    removeFromItinerary(id);
    message.success('Đã xóa điểm khỏi lịch trình');
    update();
  };

  const move = (index: number, direction: -1 | 1) => {
    const next = index + direction;
    if (next < 0 || next >= itinerary.length) return;
    const copy = [...itinerary];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    reorderItinerary(copy);
    update();
  };

  return (
    <div style={{ padding: 20 }}>
      <Title level={3}>Tạo lịch trình du lịch</Title>

      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Text>Thời gian tham quan: <b>{visitTime.toFixed(1)} giờ</b></Text>
          <Text>Thời gian di chuyển ước tính: <b>{travelTime.toFixed(1)} giờ</b></Text>
          <Text>Tổng ngân sách: <b>{budgetSummary.total.toLocaleString()} VNĐ</b></Text>
        </Space>
      </Card>

      <Row gutter={16}>
        <Col xs={24} lg={12}>
          <Card title='Lịch trình của bạn' bordered>
            <List
              dataSource={itinerary}
              renderItem={(item: ItineraryItem, index) => (
                <List.Item
                  actions={[
                    <Button size='small' onClick={() => move(index, -1)} disabled={index === 0}>Lên</Button>,
                    <Button size='small' onClick={() => move(index, 1)} disabled={index === itinerary.length - 1}>Xuống</Button>,
                    <Button danger size='small' onClick={() => handleRemove(item.id)}>Xóa</Button>,
                  ]}
                >
                  <List.Item.Meta
                    title={`Ngày ${item.day}: ${item.name}`}
                    description={`Loại: ${item.type} · Điểm: ${item.location} · Giá tham quan: ${item.price.toLocaleString()} VNĐ`}
                  />
                  <div>
                    <Text>Ăn: {item.foodBudget.toLocaleString()} VNĐ</Text><br />
                    <Text>Lưu trú: {item.stayBudget.toLocaleString()} VNĐ</Text><br />
                    <Text>Di chuyển: {item.travelBudget.toLocaleString()} VNĐ</Text>
                  </div>
                </List.Item>
              )}
              locale={{ emptyText: 'Chưa có điểm đến trong lịch trình' }}
            />
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title='Thêm từ điểm đến có sẵn' bordered>
            <List
              dataSource={destinations}
              renderItem={(item) => (
                <List.Item actions={[<Button type='primary' size='small' onClick={() => handleAdd(item.id)}>Thêm</Button>]}> 
                  <List.Item.Meta title={`${item.name} (${item.type})`} description={`${item.location} · ${item.price.toLocaleString()} VNĐ`} />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Divider />
      <Card title='Tổng ngân sách chi tiết'>
        <Row gutter={[16, 16]}>
          <Col span={8}><Text>Ăn uống: <strong>{budgetSummary.food.toLocaleString()} VNĐ</strong></Text></Col>
          <Col span={8}><Text>Lưu trú: <strong>{budgetSummary.stay.toLocaleString()} VNĐ</strong></Text></Col>
          <Col span={8}><Text>Di chuyển: <strong>{budgetSummary.travel.toLocaleString()} VNĐ</strong></Text></Col>
        </Row>
      </Card>
    </div>
  );
};

export default LichTrinh;
