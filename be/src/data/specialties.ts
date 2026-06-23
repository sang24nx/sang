import { Specialty } from '../types';

export const specialties: Specialty[] = [
  {
    id: 'noi-khoa',
    name: 'Nội khoa',
    icon: 'Stethoscope',
    description: 'Khám và điều trị các bệnh lý nội khoa tổng quát.',
    detailedDescription: 'Khoa Nội tổng quát cung cấp dịch vụ khám, chẩn đoán và điều trị toàn diện cho các bệnh lý nội khoa.',
    services: [
      { name: 'Khám nội tổng quát', description: 'Kiểm tra sức khỏe định kỳ.' },
      { name: 'Tầm soát ung thư sớm', description: 'Phát hiện sớm dấu hiệu ung thư.' },
      { name: 'Điều trị Nội tiết - Đái tháo đường', description: 'Quản lý bệnh tiểu đường và rối loạn nội tiết.' },
      { name: 'Nội tiêu hóa - Gan mật', description: 'Chẩn đoán và điều trị bệnh lý dạ dày, gan, mật.' }
    ]
  },
  {
    id: 'ngoai-khoa',
    name: 'Ngoại khoa',
    icon: 'Activity',
    description: 'Phẫu thuật điều trị các bệnh lý ngoại khoa.',
    detailedDescription: 'Khoa Ngoại thực hiện các ca phẫu thuật từ đơn giản đến phức tạp với kỹ thuật xâm lấn tối thiểu.',
    services: [
      { name: 'Phẫu thuật nội soi', description: 'Kỹ thuật xâm lấn tối thiểu.' },
      { name: 'Ngoại tiêu hóa', description: 'Phẫu thuật các bệnh lý đường tiêu hóa.' },
      { name: 'Ngoại chấn thương', description: 'Xử lý chấn thương chỉnh hình.' }
    ]
  },
  {
    id: 'san-phu-khoa',
    name: 'Sản phụ khoa',
    icon: 'Baby',
    description: 'Chăm sóc sức khỏe phụ nữ và thai sản.',
    detailedDescription: 'Cung cấp dịch vụ chăm sóc thai sản trọn gói và điều trị các bệnh lý phụ khoa.',
    services: [
      { name: 'Khám thai định kỳ', description: 'Theo dõi sức khỏe mẹ và bé.' },
      { name: 'Sinh con trọn gói', description: 'Dịch vụ sinh con an toàn.' }
    ]
  },
  {
    id: 'nhi-khoa',
    name: 'Nhi khoa',
    icon: 'HeartPulse',
    description: 'Khám và điều trị cho trẻ em.',
    detailedDescription: 'Đội ngũ bác sĩ nhi khoa giàu kinh nghiệm trong môi trường thân thiện với trẻ em.',
    services: [
      { name: 'Tiêm chủng vaccine', description: 'Đầy đủ các loại vaccine cho trẻ.' },
      { name: 'Khám nhi tổng quát', description: 'Theo dõi sự phát triển của trẻ.' }
    ]
  },
  {
    id: 'tim-mach',
    name: 'Tim mạch',
    icon: 'Heart',
    description: 'Chuyên khoa sâu về các bệnh lý tim mạch.',
    detailedDescription: 'Trung tâm Tim mạch với khả năng can thiệp tim mạch phức tạp.',
    services: [
      { name: 'Điện tâm đồ', description: 'Kiểm tra nhịp tim.' },
      { name: 'Siêu âm tim', description: 'Chẩn đoán hình ảnh tim.' },
      { name: 'Can thiệp mạch vành', description: 'Đặt stent và can thiệp mạch máu.' }
    ]
  },
  {
    id: 'rang-ham-mat',
    name: 'Răng Hàm Mặt',
    icon: 'Smile',
    description: 'Dịch vụ nha khoa và phẫu thuật hàm mặt.',
    detailedDescription: 'Dịch vụ nha khoa thẩm mỹ với công nghệ CAD/CAM hiện đại.',
    services: [
      { name: 'Niềng răng thẩm mỹ', description: 'Chỉnh nha hiện đại.' },
      { name: 'Trồng răng Implant', description: 'Phục hình răng đã mất.' }
    ]
  }
];
