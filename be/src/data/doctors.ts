import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: 'dr-nguyen-van-a',
    name: 'GS.TS. Nguyễn Văn An',
    title: 'Chuyên gia Tim mạch can thiệp',
    specialtyId: 'tim-mach',
    specialtyName: 'Tim mạch',
    image: 'https://i.pravatar.cc/400?img=11',
    rating: 4.9,
    experience: '35 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Hà Nội (1988)',
      'Thực tập sinh Tim mạch tại Bệnh viện Lariboisière, Pháp (1995)',
      'Tiến sĩ Y khoa chuyên ngành Tim mạch (2000)',
      'Giáo sư Y khoa — Đại học Y Hà Nội (2010)'
    ],
    bio: 'GS.TS. Nguyễn Văn An là một trong những chuyên gia hàng đầu về tim mạch can thiệp tại Việt Nam với hơn 35 năm kinh nghiệm. Ông đã thực hiện hơn 5.000 ca can thiệp mạch vành và là tác giả của nhiều công trình nghiên cứu khoa học được công bố quốc tế.'
  },
  {
    id: 'dr-le-thi-bich',
    name: 'PGS.TS. Lê Thị Bích',
    title: 'Trưởng khoa Nội tiết',
    specialtyId: 'noi-khoa',
    specialtyName: 'Nội khoa',
    image: 'https://i.pravatar.cc/400?img=47',
    rating: 4.8,
    experience: '28 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Dược TP.HCM (1996)',
      'Thạc sĩ Y khoa tại Đại học Melbourne, Úc (2002)',
      'Phó Giáo sư chuyên ngành Nội tiết (2015)'
    ],
    bio: 'PGS.TS. Lê Thị Bích có nhiều công trình nghiên cứu khoa học về bệnh tiểu đường và các rối loạn nội tiết tố. Bà là người tiên phong trong việc áp dụng phác đồ điều trị tiểu đường type 2 theo chuẩn quốc tế tại Việt Nam.'
  },
  {
    id: 'dr-tran-van-cuong',
    name: 'TS.BS. Trần Văn Cường',
    title: 'Chuyên gia Ngoại tiêu hóa',
    specialtyId: 'ngoai-khoa',
    specialtyName: 'Ngoại khoa',
    image: 'https://i.pravatar.cc/400?img=12',
    rating: 5.0,
    experience: '20 năm kinh nghiệm',
    education: [
      'Bác sĩ nội trú Ngoại khoa — Đại học Y Hà Nội (2004)',
      'Tiến sĩ Y khoa chuyên ngành Ngoại tiêu hóa (2010)',
      'Chứng chỉ phẫu thuật nội soi nâng cao — Nhật Bản (2012)'
    ],
    bio: 'TS.BS. Trần Văn Cường nổi tiếng với kỹ thuật phẫu thuật nội soi ít xâm lấn, đặc biệt trong điều trị ung thư đại trực tràng và các bệnh lý đường tiêu hóa phức tạp.'
  },
  {
    id: 'dr-pham-thi-dung',
    name: 'BSCKII. Phạm Thị Dung',
    title: 'Chuyên gia Nhi khoa',
    specialtyId: 'nhi-khoa',
    specialtyName: 'Nhi khoa',
    image: 'https://i.pravatar.cc/400?img=48',
    rating: 4.7,
    experience: '15 năm kinh nghiệm',
    education: [
      'Bác sĩ Chuyên khoa II Nhi khoa — Đại học Y Hà Nội (2009)',
      'Chứng chỉ Nhi khoa nâng cao tại KK Women\'s and Children\'s Hospital, Singapore (2014)'
    ],
    bio: 'BSCKII. Phạm Thị Dung luôn được các bệnh nhi yêu mến bởi sự dịu dàng và khả năng chẩn đoán chính xác. Bà có chuyên môn sâu về bệnh lý hô hấp và tiêu hóa ở trẻ em.'
  },
  {
    id: 'dr-hoang-minh-duc',
    name: 'ThS.BS. Hoàng Minh Đức',
    title: 'Bác sĩ Sản phụ khoa',
    specialtyId: 'san-phu-khoa',
    specialtyName: 'Sản phụ khoa',
    image: 'https://i.pravatar.cc/400?img=13',
    rating: 4.8,
    experience: '12 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Hà Nội (2012)',
      'Thạc sĩ Sản phụ khoa (2016)',
      'Chứng chỉ siêu âm thai nhi nâng cao — Pháp (2018)'
    ],
    bio: 'ThS.BS. Hoàng Minh Đức chuyên về theo dõi thai kỳ nguy cơ cao và siêu âm chẩn đoán tiền sản. Ông đã hỗ trợ hơn 3.000 ca sinh an toàn tại bệnh viện.'
  },
  {
    id: 'dr-nguyen-thi-em',
    name: 'BS.CKI. Nguyễn Thị Em',
    title: 'Bác sĩ Răng Hàm Mặt',
    specialtyId: 'rang-ham-mat',
    specialtyName: 'Răng Hàm Mặt',
    image: 'https://i.pravatar.cc/400?img=49',
    rating: 4.6,
    experience: '10 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Dược TP.HCM chuyên ngành Răng Hàm Mặt (2014)',
      'Chuyên khoa I Răng Hàm Mặt (2018)',
      'Chứng chỉ Implant nha khoa — Hàn Quốc (2020)'
    ],
    bio: 'BS.CKI. Nguyễn Thị Em có chuyên môn sâu về phục hình răng thẩm mỹ và cấy ghép Implant. Bà luôn chú trọng đến sự thoải mái của bệnh nhân trong quá trình điều trị.'
  },
  {
    id: 'dr-vo-thanh-phong',
    name: 'TS.BS. Võ Thanh Phong',
    title: 'Chuyên gia Tim mạch',
    specialtyId: 'tim-mach',
    specialtyName: 'Tim mạch',
    image: 'https://i.pravatar.cc/400?img=14',
    rating: 4.9,
    experience: '22 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Dược TP.HCM (2002)',
      'Tiến sĩ Tim mạch — Đại học Paris VI, Pháp (2008)',
      'Chứng chỉ siêu âm tim nâng cao — Mỹ (2011)'
    ],
    bio: 'TS.BS. Võ Thanh Phong là chuyên gia hàng đầu về siêu âm tim và chẩn đoán bệnh lý van tim. Ông đã thực hiện hơn 10.000 ca siêu âm tim và tham gia nhiều hội nghị tim mạch quốc tế.'
  },
  {
    id: 'dr-bui-thi-giang',
    name: 'BSCKII. Bùi Thị Giang',
    title: 'Trưởng khoa Nhi',
    specialtyId: 'nhi-khoa',
    specialtyName: 'Nhi khoa',
    image: 'https://i.pravatar.cc/400?img=50',
    rating: 4.9,
    experience: '18 năm kinh nghiệm',
    education: [
      'Tốt nghiệp Đại học Y Hà Nội (2006)',
      'Bác sĩ Chuyên khoa II Nhi khoa (2012)',
      'Chứng chỉ Nhi khoa sơ sinh — Nhật Bản (2015)'
    ],
    bio: 'BSCKII. Bùi Thị Giang là chuyên gia về nhi khoa sơ sinh và bệnh lý thần kinh trẻ em. Bà đã cứu sống nhiều trẻ sơ sinh non tháng với các phương pháp điều trị tiên tiến.'
  }
];
