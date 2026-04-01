import { Button, Card, Col, Row, Select, Slider, Space, Typography, message } from 'antd';
import { useMemo, useState } from 'react';
import { getDestinations, addToItinerary } from '@/services/destinationService';
import { Destination } from '@/models/destination';

const { Title, Text, Paragraph } = Typography;

const typeOptions: Array<'Tất cả' | 'Biển' | 'Núi' | 'Thành phố'> = ['Tất cả', 'Biển', 'Núi', 'Thành phố'];

const KhamPha = () => {
  const [typeFilter, setTypeFilter] = useState<typeof typeOptions[number]>('Tất cả');
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [priceFilter, setPriceFilter] = useState<[number, number]>([0, 100000000]);
  const [sortBy, setSortBy] = useState<'none' | 'priceAsc' | 'priceDesc' | 'ratingDesc'>('none');

  const rawDestinations = useMemo(() => getDestinations(), []);

  const filtered = useMemo(() => {
    let list = rawDestinations;
    if (typeFilter !== 'Tất cả') list = list.filter((d) => d.type === typeFilter);
    list = list.filter((d) => d.rating >= ratingFilter && d.price >= priceFilter[0] && d.price <= priceFilter[1]);

    if (sortBy === 'priceAsc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'priceDesc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'ratingDesc') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [rawDestinations, typeFilter, ratingFilter, priceFilter, sortBy]);

  const handleAddToItinerary = (item: Destination) => {
    addToItinerary(item);
    message.success(`${item.name} đã được thêm vào lịch trình`);
  };

  return (
    <div style={{ padding: 20 }}>
      <Title level={3}>Khám phá điểm đến</Title>
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <div>
            <Text>Loại hình</Text>
            <Select value={typeFilter} style={{ minWidth: 120, marginLeft: 8 }} onChange={(val) => setTypeFilter(val)} options={typeOptions.map((t) => ({ value: t, label: t }))} />
          </div>
          <div>
            <Text>Đánh giá tối thiểu</Text>
            <Select value={ratingFilter} style={{ minWidth: 120, marginLeft: 8 }} onChange={(val) => setRatingFilter(val)} options={[0,1,2,3,4,5].map((x)=>({value:x,label: x===0 ? 'Tất cả': `${x}+`}))} />
          </div>
          <div style={{ minWidth: 260 }}>
            <Text>Giá (VNĐ)</Text>
            <Slider range min={0} max={100000000} value={priceFilter} onChange={(v) => setPriceFilter(v as [number, number])} tooltipVisible />
          </div>
          <div>
            <Text>Sắp xếp</Text>
            <Select value={sortBy} style={{ minWidth: 180, marginLeft: 8 }} onChange={(v) => setSortBy(v)} options={[
              { value: 'none', label: 'Mặc định' },
              { value: 'priceAsc', label: 'Giá tăng' },
              { value: 'priceDesc', label: 'Giá giảm' },
              { value: 'ratingDesc', label: 'Đánh giá cao' },
            ]} />
          </div>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        {filtered.map((item) => (
          <Col xs={24} sm={12} lg={8} xl={6} key={item.id}>
            <Card
              hoverable
              cover={<img alt={item.name} src={item.image} style={{ height: 170, objectFit: 'cover' }} />}
              actions={[
                <Button type='primary' onClick={() => handleAddToItinerary(item)}>Thêm lịch trình</Button>,
              ]}
            >
              <Card.Meta title={`${item.name} (${item.type})`} description={item.location} />
              <Paragraph ellipsis={{ rows: 2 }}>{item.description}</Paragraph>
              <Space>
                <Text strong>{item.rating.toFixed(1)} ⭐</Text>
                <Text type='danger'>{item.price.toLocaleString()} VNĐ</Text>
              </Space>
            </Card>
          </Col>
        ))}
        {!filtered.length && (
          <Col span={24} style={{ textAlign: 'center', padding: 48 }}>
            <Text>Không có điểm đến phù hợp với bộ lọc.</Text>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default KhamPha;
