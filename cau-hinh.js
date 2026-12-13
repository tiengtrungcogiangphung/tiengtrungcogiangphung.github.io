/* =================================================================
   CẤU HÌNH WEBSITE — Tiếng Trung Cô Giang Phùng
   Nhờ Claude sửa file này, hoặc tự sửa trên GitHub (bấm ✏️), rồi lưu.
   ================================================================= */
window.TTGP = {
  ten: 'Tiếng Trung Cô Giang Phùng',

  // Địa chỉ "Ứng dụng web" lấy từ Google Apps Script (bắt đầu bằng https://script.google.com/...).
  // Để trống '' = CHẾ ĐỘ THỬ: ai cũng vào học được, điểm không gửi về cho cô.
  mayChu: 'https://script.google.com/macros/s/AKfycby6eyk84EkaBZeAespcQ7hnXrbidb2L8atpS1dY3nye9prXQim38QNLpoVkyvIMXV6HnQ/exec',

  // Thông tin liên hệ ở cuối trang (để trống '' thì mục đó không hiện):
  zalo: '',        // ví dụ: '0912345678'
  facebook: '',    // ví dụ: 'https://facebook.com/tiengtrungcogiangphung'
  dienThoai: '',   // ví dụ: '0912 345 678'
  email: '',       // ví dụ: 'cogiangphung@gmail.com'

  // Mỗi vòng phải đạt ít nhất bao nhiêu % thì tính là "đã qua".
  // Qua đủ 5 vòng của một bài thì bài tiếp theo trong khóa mới mở.
  // (Nhớ sửa cả DIEM_QUA trong Apps Script cho giống.)
  diemQua: 70,
  diemQuaVong: { 5: 50 },   // riêng vòng 5 Luyện nói chỉ cần 50% (nhớ sửa DIEM_QUA_VONG trong Apps Script cho giống)

  /* CÁC KHÓA HỌC
     "ma" phải giống mã cô ghi ở cột "Khóa học" trong trang tính HocVien
     (không phân biệt dấu gạch: HSK1-2 và HSK12 được coi là một).
     Học viên chỉ thấy những khóa có mã trong ô của mình.               */
  KHOA: [
    { ma: 'HSK1-2', ten: 'Khóa HSK 1–2 · Nền tảng', moTa: 'Từ vựng HSK 1 và 2, học theo bộ thủ', soTu: 481 }   // soTu = số từ KHÔNG TRÙNG của cả khóa (hiện ở trang chủ)
    , { ma: 'GIAOTIEP-A', ten: 'Tự tin giao tiếp tiếng Trung A', moTa: 'Theo giáo trình Tự tin giao tiếp tiếng Trung – Sơ cấp của cô Giang Phùng' }
    // Mở khóa mới sau này, ví dụ:
    // , { ma: 'HSK3', ten: 'Khóa HSK 3 · Trung cấp', moTa: 'Từ vựng HSK 3' }
  ],

  /* DANH SÁCH BÀI HỌC (theo thứ tự trong từng khóa)
     khoa: mã khóa · bai: số thứ tự bài trong khóa
     san: true  = đã có game · san: false = hiện thẻ "Sắp ra mắt"        */
  GAMES: [
    { id: 'bo-nhan', am: 'rén', nghia: 'người', khoa: 'HSK1-2', bai: 1, file: 'games/bo-nhan.html', han: '人', ten: 'Giải mã bộ Nhân', bo: '人 / 亻', tu: 21, vong: 5, mau: '#7b4bc4', san: true },
    { id: 'xich-bat', am: 'chì · bā', nghia: 'bước chân · số tám', khoa: 'HSK1-2', bai: 2, file: 'games/xich-bat.html', han: '彳八', ten: 'Bộ Xích và Bộ Bát', bo: '彳 / 八', tu: 11, vong: 5, mau: '#8a5a14', san: true },
    { id: 'bo-khau', am: 'kǒu', nghia: 'miệng', khoa: 'HSK1-2', bai: 3, file: 'games/bo-khau.html', han: '口', ten: 'Giải mã bộ Khẩu', bo: '口', tu: 32, vong: 5, mau: '#a3133a', san: true },
    { id: 'bo-vi', am: 'wéi', nghia: 'bao quanh', khoa: 'HSK1-2', bai: 4, file: 'games/bo-vi.html', han: '囗', ten: 'Giải mã bộ Vi', bo: '囗', tu: 13, vong: 5, mau: '#5b2bc0', san: true },
    { id: 'bo-thu', am: 'shǒu', nghia: 'tay', khoa: 'HSK1-2', bai: 5, file: 'games/bo-thu.html', han: '手', ten: 'Giải mã bộ Thủ', bo: '手 / 扌', tu: 13, vong: 5, mau: '#b5530f', san: true },
    { id: 'bo-tho', am: 'tǔ', nghia: 'đất', khoa: 'HSK1-2', bai: 6, file: 'games/bo-tho.html', han: '土', ten: 'Giải mã bộ Thổ', bo: '土', tu: 17, vong: 5, mau: '#8b4a2b', san: true },
    { id: 'bo-moc', am: 'mù', nghia: 'cây, gỗ', khoa: 'HSK1-2', bai: 7, file: 'games/bo-moc.html', han: '木', ten: 'Giải mã bộ Mộc', bo: '木', tu: 16, vong: 5, mau: '#2e6b3a', san: true },
    { id: 'bo-muc', am: 'mù', nghia: 'mắt', khoa: 'HSK1-2', bai: 8, file: 'games/bo-muc.html', han: '目', ten: 'Giải mã bộ Mục', bo: '目', tu: 7, vong: 5, mau: '#264b7d', san: true },
    { id: 'bo-tam', am: 'xīn', nghia: 'tim, lòng', khoa: 'HSK1-2', bai: 9, file: 'games/bo-tam.html', han: '心', ten: 'Giải mã bộ Tâm', bo: '心 / 忄', tu: 11, vong: 5, mau: '#9e2a3a', san: true },
    { id: 'bo-thuy', am: 'shuǐ', nghia: 'nước', khoa: 'HSK1-2', bai: 10, file: 'games/bo-thuy.html', han: '水', ten: 'Giải mã bộ Thủy', bo: '水 / 氵', tu: 8, vong: 5, mau: '#1f6b8a', san: true },
    { id: 'bo-nhat', am: 'rì', nghia: 'mặt trời, ngày', khoa: 'HSK1-2', bai: 11, file: 'games/bo-nhat.html', han: '日', ten: 'Giải mã bộ Nhật', bo: '日', tu: 14, vong: 5, mau: '#b5501a', san: true },
    { id: 'bach-hoa', am: 'bái · huǒ', nghia: 'trắng · lửa', khoa: 'HSK1-2', bai: 12, file: 'games/bach-hoa.html', han: '白火', ten: 'Bộ Bạch và Bộ Hỏa', bo: '白 / 火 / 灬', tu: 12, vong: 5, mau: '#c0450f', san: true },
    { id: 'tuc-dieu', am: 'zú · niǎo', nghia: 'chân · chim', khoa: 'HSK1-2', bai: 13, file: 'games/tuc-dieu.html', han: '足鸟', ten: 'Bộ Túc và Bộ Điểu', bo: '足 / ⻊ / 鸟', tu: 9, vong: 5, mau: '#0f766e', san: true },
    { id: 'bo-nu', am: 'nǚ', nghia: 'nữ, phụ nữ', khoa: 'HSK1-2', bai: 14, file: 'games/bo-nu.html', han: '女', ten: 'Giải mã bộ Nữ', bo: '女', tu: 17, vong: 5, mau: '#c2185b', san: true },
    { id: 'bo-xa', am: 'chē', nghia: 'xe', khoa: 'HSK1-2', bai: 15, file: 'games/bo-xa.html', han: '车', ten: 'Giải mã bộ Xa', bo: '车', tu: 10, vong: 5, mau: '#1d4ed8', san: true },
    { id: 'chu-hao', am: 'hǎo', nghia: 'tốt, hay', khoa: 'HSK1-2', bai: 16, file: 'games/chu-hao.html', han: '好', ten: 'Chữ Hảo 好', bo: '好', tu: 9, vong: 5, mau: '#be185d', san: true },
    { id: 'bo-tu', am: 'zǐ', nghia: 'con', khoa: 'HSK1-2', bai: 17, file: 'games/bo-tu.html', han: '子', ten: 'Giải mã bộ Tử', bo: '子', tu: 15, vong: 5, mau: '#0e7490', san: true },
    { id: 'bang-mien', am: 'bīng · mián', nghia: 'băng · mái nhà', khoa: 'HSK1-2', bai: 18, file: 'games/bang-mien.html', han: '冫宀', ten: 'Bộ Băng và Bộ Miên', bo: '冫 / 宀', tu: 18, vong: 5, mau: '#92400e', san: true },
    { id: 'thao-nguyet', am: 'cǎo · yuè', nghia: 'cỏ · trăng', khoa: 'HSK1-2', bai: 19, file: 'games/thao-nguyet.html', han: '艹月', ten: 'Bộ Thảo đầu và Bộ Nguyệt', bo: '艹 / 月', tu: 23, vong: 5, mau: '#4338ca', san: true },
    { id: 'bo-ngon', am: 'yán', nghia: 'lời nói', khoa: 'HSK1-2', bai: 20, file: 'games/bo-ngon.html', han: '言', ten: 'Giải mã bộ Ngôn', bo: '言 / 讠', tu: 18, vong: 5, mau: '#be123c', san: true },
    { id: 'dai-dien', am: 'dà · diàn', nghia: 'lớn · điện', khoa: 'HSK1-2', bai: 21, file: 'games/dai-dien.html', han: '大电', ten: 'Bộ Đại và Bộ Điện', bo: '大 / 电', tu: 15, vong: 5, mau: '#a16207', san: true },
    { id: 'phu-dien-khuyen', am: 'fù · miàn · quǎn', nghia: 'cha · mặt · chó', khoa: 'HSK1-2', bai: 22, file: 'games/phu-dien-khuyen.html', han: '父面犬', ten: 'Bộ Phụ, Bộ Diện và Bộ Khuyển', bo: '父 / 面 / 犭', tu: 16, vong: 5, mau: '#7e22ce', san: true },
    { id: 'me-vuong-lao', am: 'mǐ · wáng · lǎo', nghia: 'gạo · vua · già', khoa: 'HSK1-2', bai: 23, file: 'games/me-vuong-lao.html', han: '米王耂', ten: 'Bộ Mễ, Bộ Vương và Bộ Lão đầu', bo: '米 / 王 / 耂', tu: 22, vong: 5, mau: '#065f46', san: true },
    { id: 'quai-suoc', am: 'chuò', nghia: 'bước đi', khoa: 'HSK1-2', bai: 24, file: 'games/quai-suoc.html', han: '辶', ten: 'Bộ Quai sước', bo: '辶', tu: 30, vong: 5, mau: '#0e7490', san: true },
    { id: 'kim-tieu-y', am: 'jīn · xiǎo · yī', nghia: 'kim loại · nhỏ · áo', khoa: 'HSK1-2', bai: 25, file: 'games/kim-tieu-y.html', han: '金小衣', ten: 'Bộ Kim, Bộ Tiểu và Bộ Y', bo: '钅 / 小 / 衤', tu: 17, vong: 5, mau: '#a16207', san: true },
    { id: 'ho-dien-mich-nach', am: 'hù · tián · mì · nè', nghia: 'cửa · ruộng · tơ · bệnh', khoa: 'HSK1-2', bai: 26, file: 'games/ho-dien-mich-nach.html', han: '户田糸疒', ten: 'Bộ Hộ, Bộ Điền, Bộ Mịch và Bộ Nạch', bo: '户 / 田 / 纟 / 疒', tu: 27, vong: 5, mau: '#b91c1c', san: true },
    { id: 'thuc-vu-nguu', am: 'shí · yǔ · niú', nghia: 'ăn · mưa · trâu bò', khoa: 'HSK1-2', bai: 27, file: 'games/thuc-vu-nguu.html', han: '食雨牛', ten: 'Bộ Thực, Bộ Vũ và Bộ Ngưu', bo: '饣 / 雨 / 牛', tu: 19, vong: 5, mau: '#c2410c', san: true },
    { id: 'can-boi-kien', am: 'jīn · bèi · jiàn', nghia: 'rìu, khăn · vỏ sò · thấy', khoa: 'HSK1-2', bai: 28, file: 'games/can-boi-kien.html', han: '斤巾贝见', ten: 'Bộ Cân, Bộ Bối và Bộ Kiến', bo: '斤 / 巾 / 贝 / 见', tu: 28, vong: 5, mau: '#334155', san: true },
    { id: 'mon-quynh-dao-luc-nghiem', am: 'mén · jiōng · dāo · lì · guǎng', nghia: 'cửa · khung · dao · sức · mái nhà', khoa: 'HSK1-2', bai: 29, file: 'games/mon-quynh-dao-luc-nghiem.html', han: '门冂刀力广', ten: 'Bộ Môn, Quynh, Đao, Lực và Nghiễm', bo: '门 / 冂 / 刂 / 力 / 广', tu: 49, vong: 5, mau: '#1d4ed8', san: true },
    { id: 'sinh-truc-lap-van', am: 'shēng · zhú · lì · wén', nghia: 'sinh ra · tre · đứng · văn', khoa: 'HSK1-2', bai: 30, file: 'games/sinh-truc-lap-van.html', han: '生竹立文', ten: 'Bộ Sinh, Trúc, Lập và Văn', bo: '生 / ⺮ / 立 / 文', tu: 43, vong: 5, mau: '#15803d', san: true },
    { id: 'phi-khi-huu-nhi', am: 'fēi · qì · yòu · ér', nghia: 'bay · hơi · bàn tay · con', khoa: 'HSK1-2', bai: 31, file: 'games/phi-khi-huu-nhi.html', han: '飞气又儿', ten: 'Bộ Phi, Khí, Hựu và Nhi', bo: '飞 / 非 / 气 / 又 / 儿', tu: 34, vong: 5, mau: '#6d28d9', san: true },
    { id: 'phuong-ly-trung-son-si-cung-tu-than', am: 'fāng · lǐ · chóng · shān · shì · gōng · zì · shēn', nghia: 'phương · làng · sâu · núi · kẻ sĩ · cung · mũi · thân', khoa: 'HSK1-2', bai: 32, file: 'games/phuong-ly-trung-son-si-cung-tu-than.html', han: '方里虫山士弓自身', ten: 'Bộ Phương, Lý, Trùng, Sơn, Sĩ, Cung, Tự và Thân', bo: '方 / 里 / 虫 / 山 / 士 / 弓 / 自 / 身', tu: 32, vong: 5, mau: '#9a3412', san: true },
    { id: 'hao-bat-thien-thuong-ha', am: 'hǎo · bù · tiān · shàng · xià', nghia: 'tốt · không · trời · trên · dưới', khoa: 'HSK1-2', bai: 33, file: 'games/hao-bat-thien-thuong-ha.html', han: '好不天上下', ten: 'Chữ Hảo, Bất, Thiên, Thượng và Hạ', bo: '好 / 不 / 天 / 上 / 下', tu: 50, vong: 5, mau: '#0369a1', san: true },
    { id: 'y-nien-diem-thu-mot', am: 'yī · nián · diàn · shū · méi', nghia: 'y · năm · tiệm · sách · không', khoa: 'HSK1-2', bai: 34, file: 'games/y-nien-diem-thu-mot.html', han: '医年店书没', ten: 'Chữ Y, Niên, Điếm, Thư và Một', bo: '医 / 年 / 店 / 书 / 没', tu: 25, vong: 5, mau: '#4d7c0f', san: true },
    { id: 'nhat-na-trung-qua-hoc', am: 'yī · nà · zhōng · guò · xué', nghia: 'một · kia · giữa · qua · học', khoa: 'HSK1-2', bai: 35, file: 'games/nhat-na-trung-qua-hoc.html', han: '一那中过学', ten: 'Chữ Nhất, Na, Trung, Quá và Học', bo: '一 / 那 / 中 / 过 / 学', tu: 39, vong: 5, mau: '#a21caf', san: true },
    // ----- Khóa Tự tin giao tiếp tiếng Trung A (bài 1–9 chỉ học phiên âm) -----
    { id: 'gt-a-01', am: '', nghia: 'Xưng hô và chào hỏi', khoa: 'GIAOTIEP-A', bai: 1, file: 'games/gt-a-01.html', han: 'nǐ hǎo', ten: 'Xưng hô và chào hỏi', bo: '', tu: 16, vong: 5, mau: '#c2410c', san: true },
    { id: 'gt-a-02', am: '', nghia: 'Số đếm', khoa: 'GIAOTIEP-A', bai: 2, file: 'games/gt-a-02.html', han: 'yī èr sān', ten: 'Số đếm', bo: '', tu: 28, vong: 5, mau: '#0369a1', san: true }
  ]
};
