import { Card, Col, InputNumber, Progress, Row, Space, Statistic, Typography, Alert } from 'antd';
import { useMemo, useState } from 'react';
import { getItinerary } from '@/services/destinationService';
import { calculateBudget } from '@/utils/calculate';

const { Title, Text } = Typography;

const NganSach = () => {
  const [budgetCap, setBudgetCap] = useState<number>(10000000);
  const itinerary = useMemo(() => getItinerary(), []);
  const summary = useMemo(() => calculateBudget(itinerary), [itinerary]);

  const percent = Math.min(100, (summary.total / (budgetCap || 1)) * 100);
  const isOver = summary.total > budgetCap;

  const categories = [
    { name: 'Ăn uống', value: summary.food, color: '#1890ff' },
    { name: 'Lưu trú', value: summary.stay, color: '#52c41a' },
    { name: 'Di chuyển', value: summary.travel, color: '#faad14' },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Title level={3}>Quản lý ngân sách</Title>

      <Card style={{ marginBottom: 16 }}>
        <Space align='baseline'>
          <Text>Mức ngân sách tối đa (VNĐ):</Text>
          <InputNumber min={0} value={budgetCap} formatter={(val) => `${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')} parser={(val) => Number(val?.replace(/\./g, ''))} onChange={(value) => setBudgetCap(value ?? 0)} />
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card>
            <Statistic title='Tổng ngân sách dự kiến' value={summary.total} suffix='VNĐ' />
            <div style={{ marginTop: 12 }}>
              <Progress percent={Number(percent.toFixed(2))} status={isOver ? 'exception' : 'normal'} />
            </div>
            {isOver ? <Alert type='warning' message='Đã vượt ngân sách!' showIcon /> : <Alert type='success' message='Trong ngân sách' showIcon />}
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title='Phân bổ ngân sách'>
            {categories.map((c) => (
              <div key={c.name} style={{ marginBottom: 12 }}>
                <Space align='baseline' style={{ width: '100%', justifyContent: 'space-between' }}>
                  <Text>{c.name}</Text>
                  <Text strong>{c.value.toLocaleString()} VNĐ</Text>
                </Space>
                <Progress percent={summary.total ? Number(((c.value / summary.total) * 100).toFixed(1)) : 0} strokeColor={c.color} />
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default NganSach;
