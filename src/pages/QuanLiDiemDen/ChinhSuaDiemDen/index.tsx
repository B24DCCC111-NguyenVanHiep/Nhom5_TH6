import { Button, Card, Form, Input, InputNumber, message, Select, Typography } from 'antd';
import { useEffect } from 'react';
import { useHistory, useParams } from 'umi';
import { getDestinations, updateDestination } from '@/services/destinationService';
import { DestinationType } from '@/models/destination';

const { Text } = Typography;

const typeItems: DestinationType[] = ['Biển', 'Núi', 'Thành phố'];

const ChinhSuaDiemDen = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [form] = Form.useForm();

  useEffect(() => {
    const ds = getDestinations();
    const item = ds.find((x) => x.id === id);
    if (!item) {
      message.error('Không tìm thấy điểm đến');
      history.goBack();
      return;
    }
    form.setFieldsValue(item);
  }, [id, form, history]);

  const calculateTotalPrice = () => {
    const foodBudget = form.getFieldValue('foodBudget') || 0;
    const stayBudget = form.getFieldValue('stayBudget') || 0;
    const travelBudget = form.getFieldValue('travelBudget') || 0;
    const total = foodBudget + stayBudget + travelBudget;
    form.setFieldsValue({ price: total });
  };

  const validateBudgets = (_: any, value: number) => {
    const foodBudget = form.getFieldValue('foodBudget') || 0;
    const stayBudget = form.getFieldValue('stayBudget') || 0;
    const travelBudget = form.getFieldValue('travelBudget') || 0;
    const totalBudgets = foodBudget + stayBudget + travelBudget;

    if (value !== totalBudgets) {
      return Promise.reject(new Error('Giá tham quan phải bằng tổng của các ngân sách chi tiết (ăn uống + lưu trú + di chuyển)'));
    }
    return Promise.resolve();
  };

  const onFinish = (values: any) => {
    const updatedItem = {
      id,
      ...values,
      price: Number(values.price),
      rating: Number(values.rating),
      durationHours: Number(values.durationHours),
      foodBudget: Number(values.foodBudget),
      stayBudget: Number(values.stayBudget),
      travelBudget: Number(values.travelBudget),
    };
    updateDestination(updatedItem);
    message.success('Cập nhật điểm đến thành công');
    history.push('/quan-li-diem-den/DanhSachDiemDen');
  };

  return (
    <div style={{ padding: 20 }}>
      <Card title='Chỉnh sửa điểm đến'>
        <Form form={form} layout='vertical' onFinish={onFinish}>
          <Form.Item name='name' label='Tên điểm đến' rules={[{ required: true, message: 'Vui lòng nhập tên điểm đến' }]}>
            <Input placeholder='Nhập tên điểm đến' />
          </Form.Item>
          <Form.Item name='type' label='Loại hình' rules={[{ required: true, message: 'Vui lòng chọn loại hình' }]}>
            <Select placeholder='Chọn loại hình' options={typeItems.map((x) => ({ value: x, label: x }))} />
          </Form.Item>
          <Form.Item name='location' label='Địa điểm' rules={[{ required: true, message: 'Vui lòng nhập địa điểm' }]}>
            <Input placeholder='Nhập địa điểm' />
          </Form.Item>
          <Form.Item name='description' label='Mô tả'>
            <Input.TextArea placeholder='Nhập mô tả' rows={3} />
          </Form.Item>
          <Form.Item name='image' label='URL ảnh'>
            <Input placeholder='https://...' />
          </Form.Item>
          <Form.Item
            name='foodBudget'
            label='Ngân sách ăn uống'
            rules={[{ required: true, message: 'Vui lòng nhập ngân sách ăn uống' }]}
          >
            <InputNumber style={{ width: '100%' }} min={0} placeholder='0' onChange={calculateTotalPrice} />
          </Form.Item>
          <Form.Item
            name='stayBudget'
            label='Ngân sách lưu trú'
            rules={[{ required: true, message: 'Vui lòng nhập ngân sách lưu trú' }]}
          >
            <InputNumber style={{ width: '100%' }} min={0} placeholder='0' onChange={calculateTotalPrice} />
          </Form.Item>
          <Form.Item
            name='travelBudget'
            label='Ngân sách di chuyển'
            rules={[{ required: true, message: 'Vui lòng nhập ngân sách di chuyển' }]}
          >
            <InputNumber style={{ width: '100%' }} min={0} placeholder='0' onChange={calculateTotalPrice} />
          </Form.Item>
          <Form.Item
            name='price'
            label='Giá (VNĐ)'
            rules={[
              { required: true, message: 'Vui lòng nhập giá' },
              { validator: validateBudgets }
            ]}
          >
            <InputNumber style={{ width: '100%' }} min={0} placeholder='0' />
          </Form.Item>
          <Text type='secondary' style={{ fontSize: '12px', marginBottom: 16, display: 'block' }}>
            * Giá tham quan sẽ được tự động tính từ tổng các ngân sách chi tiết
          </Text>
          <Form.Item name='rating' label='Đánh giá' rules={[{ required: true, message: 'Vui lòng nhập đánh giá' }]}>
            <InputNumber style={{ width: '100%' }} min={0} max={5} step={0.1} placeholder='0' />
          </Form.Item>
          <Form.Item name='durationHours' label='Thời gian tham quan (giờ)' rules={[{ required: true, message: 'Vui lòng nhập thời gian tham quan' }]}>
            <InputNumber style={{ width: '100%' }} min={0} placeholder='0' />
          </Form.Item>

          <Form.Item>
            <Button type='primary' htmlType='submit' style={{ marginRight: 8 }}>Cập nhật</Button>
            <Button danger onClick={() => history.goBack()}>Hủy</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ChinhSuaDiemDen;