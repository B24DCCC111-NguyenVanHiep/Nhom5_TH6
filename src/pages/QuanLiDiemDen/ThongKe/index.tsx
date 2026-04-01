import { Card, List, Row, Col, Statistic, Tag } from 'antd';
import { useMemo } from 'react';
import { getItinerary } from '@/services/destinationService';
import { calculateBudget } from '@/utils/calculate';

const ThongKe = () => {
  const itinerary = useMemo(() => getItinerary(), []);
  const budget = useMemo(() => calculateBudget(itinerary), [itinerary]);

  const popular = useMemo(() => {
    const counts = itinerary.reduce<Record<string, number>>((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + 1;
      return acc;
    }, {});
    const sorted = Object.entries(counts).sort(([,a],[,b])=>b-a);
    return sorted.slice(0, 5);
  }, [itinerary]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Thống kê</h2>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title='Số điểm đến trong lịch trình' value={itinerary.length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title='Tổng ngân sách' value={budget.total.toLocaleString()} suffix='VNĐ' />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title='Chi phí di chuyển' value={budget.travel.toLocaleString()} suffix='VNĐ' />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>
        <Col span={12}>
          <Card title='Điểm đến phổ biến'>
            <List
              dataSource={popular}
              renderItem={([name, count]) => (
                <List.Item>
                  <Tag color='blue'>{count}x</Tag> {name}
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col span={12}>
          <Card title='Ngân sách theo hạng mục'>
            <List
              dataSource={[
                { label: 'Ăn uống', value: budget.food },
                { label: 'Lưu trú', value: budget.stay },
                { label: 'Di chuyển', value: budget.travel },
              ]}
              renderItem={(item) => (
                <List.Item>
                  <b>{item.label}</b> : {item.value.toLocaleString()} VNĐ
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ThongKe;
