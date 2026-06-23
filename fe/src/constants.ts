import { Specialty, Doctor, NewsItem } from './types';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'noi-khoa',
    name: 'Nội khoa',
    icon: 'Stethoscope',
    description: 'Khám và điều trị các bệnh lý nội khoa tổng quát.',
    detailedDescription: 'Khoa Nội tổng quát cung cấp dịch vụ khám, chẩn đoán và điều trị toàn diện cho các bệnh lý nội khoa như tiêu hóa, hô hấp, nội tiết, và các bệnh mãn tính.',
    services: [
      { name: 'Khám nội tổng quát', description: 'Kiểm tra sức khỏe định kỳ, tầm soát các bệnh lý nội khoa phổ biến.' },
      { name: 'Tầm soát ung thư sớm', description: 'Sử dụng các xét nghiệm và chẩn đoán hình ảnh hiện đại để phát hiện sớm dấu hiệu ung thư.' },
      { name: 'Điều trị Nội tiết - Đái tháo đường', description: 'Quản lý chuyên sâu bệnh tiểu đường, các rối loạn tuyến giáp và nội tiết tố.' },
      { name: 'Nội tiêu hóa - Gan mật', description: 'Chẩn đoán và điều trị các bệnh lý dạ dày, đại tràng, gan, mật và tụy.' },
      { name: 'Nội Thận - Tiết niệu', description: 'Điều trị các bệnh lý về thận, bàng quang và hệ tiết niệu.' },
      { name: 'Cơ xương khớp & Loãng xương', description: 'Chăm sóc và điều trị các bệnh lý về khớp, cột sống và đo mật độ xương.' },
      { name: 'Nội Hô hấp & Phổi', description: 'Điều trị hen suyễn, COPD, viêm phổi và các bệnh lý đường hô hấp.' },
      { name: 'Quản lý bệnh lý Tim mạch mãn tính', description: 'Theo dõi và điều trị cao huyết áp, suy tim và các bệnh mạch vành.' },
      { name: 'Tư vấn dinh dưỡng chuyên sâu', description: 'Thiết kế chế độ ăn uống phù hợp cho từng mặt bệnh lý cụ thể.' }
    ]
  },
  {
    id: 'ngoai-khoa',
    name: 'Ngoại khoa',
    icon: 'Activity',
    description: 'Phẫu thuật điều trị các bệnh lý ngoại khoa.',
    detailedDescription: 'Khoa Ngoại thực hiện các ca phẫu thuật từ đơn giản đến phức tạp với kỹ thuật xâm lấn tối thiểu, giúp bệnh nhân nhanh chóng hồi phục.',
    services: [
      { name: 'Phẫu thuật nội soi', description: 'Kỹ thuật xâm lấn tối thiểu giúp giảm đau và nhanh hồi phục.' },
      { name: 'Ngoại tiêu hóa', description: 'Phẫu thuật các bệnh lý đường tiêu hóa.' },
      { name: 'Ngoại chấn thương', description: 'Xử lý các chấn thương chỉnh hình và xương khớp.' },
      { name: 'Phẫu thuật thẩm mỹ', description: 'Các dịch vụ tạo hình và thẩm mỹ an toàn.' }
    ]
  },
  {
    id: 'san-phu-khoa',
    name: 'Sản phụ khoa',
    icon: 'Baby',
    description: 'Chăm sóc sức khỏe phụ nữ và thai sản.',
    detailedDescription: 'Cung cấp dịch vụ chăm sóc thai sản trọn gói, điều trị các bệnh lý phụ khoa và hỗ trợ sinh sản với công nghệ hiện đại.',
    services: [
      { name: 'Khám thai định kỳ', description: 'Theo dõi sức khỏe mẹ và bé trong suốt thai kỳ.' },
      { name: 'Sinh con trọn gói', description: 'Dịch vụ sinh con an toàn, tiện nghi và tận tâm.' },
      { name: 'Điều trị phụ khoa', description: 'Chăm sóc sức khỏe phụ khoa toàn diện.' },
      { name: 'Sàng lọc trước sinh', description: 'Phát hiện sớm các dị tật bẩm sinh.' }
    ]
  },
  {
    id: 'nhi-khoa',
    name: 'Nhi khoa',
    icon: 'HeartPulse',
    description: 'Khám và điều trị cho trẻ em.',
    detailedDescription: 'Môi trường thân thiện với trẻ em, đội ngũ bác sĩ nhi khoa giàu kinh nghiệm giúp trẻ vượt qua nỗi sợ hãi khi đi khám bệnh.',
    services: [
      { name: 'Tiêm chủng vaccine', description: 'Đầy đủ các loại vaccine chất lượng cao cho trẻ.' },
      { name: 'Khám nhi tổng quát', description: 'Theo dõi sự phát triển thể chất và trí tuệ của trẻ.' },
      { name: 'Tư vấn phát triển', description: 'Tư vấn dinh dưỡng và tâm lý cho trẻ em.' },
      { name: 'Điều trị bệnh lý nhi', description: 'Chăm sóc trẻ em khi mắc các bệnh lý phổ biến.' }
    ]
  },
  {
    id: 'tim-mach',
    name: 'Tim mạch',
    icon: 'Heart',
    description: 'Chuyên khoa sâu về các bệnh lý tim mạch.',
    detailedDescription: 'Trung tâm Tim mạch hàng đầu với khả năng can thiệp tim mạch phức tạp, đặt stent và phẫu thuật tim hở.',
    services: [
      { name: 'Điện tâm đồ', description: 'Kiểm tra nhịp tim và các dấu hiệu bất thường.' },
      { name: 'Siêu âm tim', description: 'Chẩn đoán hình ảnh cấu trúc và chức năng tim.' },
      { name: 'Can thiệp mạch vành', description: 'Đặt stent và các thủ thuật can thiệp mạch máu.' },
      { name: 'Điều trị cao huyết áp', description: 'Quản lý huyết áp và ngăn ngừa biến chứng.' }
    ]
  },
  {
    id: 'rang-ham-mat',
    name: 'Răng Hàm Mặt',
    icon: 'Smile',
    description: 'Dịch vụ nha khoa và phẫu thuật hàm mặt.',
    detailedDescription: 'Dịch vụ nha khoa thẩm mỹ và điều trị bệnh lý răng miệng với công nghệ CAD/CAM hiện đại nhất.',
    services: [
      { name: 'Niềng răng thẩm mỹ', description: 'Chỉnh nha hiện đại với mắc cài hoặc khay trong suốt.' },
      { name: 'Trồng răng Implant', description: 'Phục hình răng đã mất bằng công nghệ tiên tiến.' },
      { name: 'Tẩy trắng răng', description: 'Mang lại nụ cười trắng sáng tự tin.' },
      { name: 'Phẫu thuật hàm mặt', description: 'Xử lý các vấn đề phức tạp về hàm và mặt.' }
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-nguyen-van-a',
    name: 'GS.TS. Nguyễn Văn A',
    title: 'Chuyên gia Tim mạch',
    specialtyId: 'tim-mach',
    specialtyName: 'Tim mạch',
    image: 'https://picsum.photos/seed/doc1/400/400',
    rating: 4.9,
    experience: '35 năm kinh nghiệm',
    education: ['Tốt nghiệp Đại học Y Hà Nội', 'Thực tập sinh tại Pháp', 'Tiến sĩ Y khoa'],
    bio: 'Giáo sư Nguyễn Văn A là một trong những chuyên gia hàng đầu về tim mạch can thiệp tại Việt Nam, đã thực hiện thành công hàng ngàn ca phẫu thuật phức tạp.'
  },
  {
    id: 'dr-le-thi-b',
    name: 'PGS.TS. Lê Thị B',
    title: 'Trưởng khoa Nội',
    specialtyId: 'noi-khoa',
    specialtyName: 'Nội khoa',
    image: 'https://picsum.photos/seed/doc2/400/400',
    rating: 4.8,
    experience: '28 năm kinh nghiệm',
    education: ['Thạc sĩ Y khoa tại Úc', 'Phó Giáo sư chuyên ngành Nội tiết'],
    bio: 'Bà có nhiều công trình nghiên cứu khoa học về bệnh tiểu đường và các rối loạn nội tiết tố ở người trưởng thành.'
  },
  {
    id: 'dr-tran-van-c',
    name: 'TS.BS. Trần Văn C',
    title: 'Chuyên gia Ngoại khoa',
    specialtyId: 'ngoai-khoa',
    specialtyName: 'Ngoại khoa',
    image: 'https://picsum.photos/seed/doc3/400/400',
    rating: 5.0,
    experience: '20 năm kinh nghiệm',
    education: ['Bác sĩ nội trú Ngoại khoa', 'Tiến sĩ Y khoa chuyên ngành Tiêu hóa'],
    bio: 'Tiến sĩ Trần Văn C nổi tiếng với kỹ thuật phẫu thuật nội soi ít xâm lấn, giúp bệnh nhân giảm đau và rút ngắn thời gian nằm viện.'
  },
  {
    id: 'dr-pham-thi-d',
    name: 'BSCKII. Phạm Thị D',
    title: 'Chuyên gia Nhi khoa',
    specialtyId: 'nhi-khoa',
    specialtyName: 'Nhi khoa',
    image: 'https://picsum.photos/seed/doc4/400/400',
    rating: 4.7,
    experience: '15 năm kinh nghiệm',
    education: ['Bác sĩ Chuyên khoa II Nhi khoa', 'Chứng chỉ Nhi khoa nâng cao tại Singapore'],
    bio: 'Bác sĩ D luôn được các bệnh nhi yêu mến bởi sự dịu dàng và khả năng chẩn đoán chính xác các bệnh lý nhi khoa phức tạp.'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Hội thảo khoa học về ứng dụng AI trong y học',
    date: '12/03/2026',
    excerpt: 'Bệnh viện tổ chức hội thảo quy mô lớn với sự tham gia của các chuyên gia quốc tế...',
    content: 'Hội thảo đã thu hút hơn 500 đại biểu là các y bác sĩ, nhà khoa học trong và ngoài nước. Các chủ đề thảo luận tập trung vào việc ứng dụng trí tuệ nhân tạo trong chẩn đoán hình ảnh và quản lý hồ sơ bệnh án điện tử.',
    image: 'https://picsum.photos/seed/news1/800/600',
    category: 'Sự kiện',
    author: 'Ban Truyền thông'
  },
  {
    id: 'news-2',
    title: 'Khám sức khỏe định kỳ: Tại sao lại quan trọng?',
    date: '10/03/2026',
    excerpt: 'Việc phát hiện sớm các dấu hiệu bệnh lý giúp tăng khả năng điều trị thành công...',
    content: 'Khám sức khỏe định kỳ không chỉ giúp phát hiện sớm các bệnh lý nguy hiểm như ung thư, tim mạch mà còn giúp bạn điều chỉnh lối sống lành mạnh hơn thông qua sự tư vấn của bác sĩ.',
    image: 'https://picsum.photos/seed/news2/800/600',
    category: 'Kiến thức',
    author: 'BS. Nguyễn Văn A'
  },
  {
    id: 'news-3',
    title: 'Cập nhật quy trình đặt lịch khám trực tuyến mới',
    date: '08/03/2026',
    excerpt: 'Nhằm nâng cao trải nghiệm người bệnh, bệnh viện ra mắt hệ thống đặt lịch cải tiến...',
    content: 'Hệ thống mới cho phép người bệnh chọn chính xác giờ khám và bác sĩ mong muốn, đồng thời tích hợp thanh toán trực tuyến để giảm thiểu thời gian chờ đợi tại bệnh viện.',
    image: 'https://picsum.photos/seed/news3/800/600',
    category: 'Thông báo',
    author: 'Phòng Công nghệ thông tin'
  }
];
