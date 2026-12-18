/* =================================================================
   CẤU HÌNH WEBSITE — Tiếng Trung Cô Giang Phùng
   Nhờ Claude sửa file này, hoặc tự sửa trên GitHub (bấm ✏️), rồi lưu.
   ================================================================= */
window.TTGP = {
  ten: 'Tiếng Trung Cô Giang Phùng',

  // Địa chỉ "Ứng dụng web" lấy từ Google Apps Script (bắt đầu bằng https://script.google.com/...).
  // Để trống '' = CHẾ ĐỘ THỬ: ai cũng vào học được, điểm không gửi về cho cô.
  mayChu: 'https://script.google.com/macros/s/AKfycby6eyk84EkaBZeAespcQ7hnXrbidb2L8atpS1dY3nye9prXQim38QNLpoVkyvIMXV6HnQ/exec',

  // Số câu hỏi mỗi vòng chơi (bài nào ghi soCau riêng thì theo bài đó):
  soCauMoiVong: 10,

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
    { ma: 'HSK1-2', ten: 'Khóa HSK 1–2 · Nền tảng', moTa: 'Từ vựng HSK 1 và 2, học theo bộ thủ', soTu: 554 }   // soTu = số từ KHÔNG TRÙNG của cả khóa (hiện ở trang chủ)
    , { ma: 'GIAOTIEP-A', ten: 'Tự tin giao tiếp tiếng Trung A', moTa: 'Theo giáo trình Tự tin giao tiếp tiếng Trung – Sơ cấp của cô Giang Phùng' }
    // Mở khóa mới sau này, ví dụ:
    // , { ma: 'HSK3', ten: 'Khóa HSK 3 · Trung cấp', moTa: 'Từ vựng HSK 3' }
  ],

  /* DANH SÁCH BÀI HỌC (theo thứ tự trong từng khóa)
     khoa: mã khóa · bai: số thứ tự bài trong khóa
     san: true  = đã có game · san: false = hiện thẻ "Sắp ra mắt"        */
  GAMES: [
    { id: 'bo-nhan', am: 'rén', nghia: 'người', khoa: 'HSK1-2', bai: 1, file: 'games/bo-nhan.html', han: '人', ten: 'Giải mã bộ Nhân', bo: '人 / 亻', tu: 21, vong: 5, mau: '#7b4bc4', san: true },
    { id: 'xich-bat-v2', am: 'chì · bā · shǒu', nghia: 'bước chân · tám · tay', khoa: 'HSK1-2', bai: 2, file: 'games/xich-bat.html', han: '彳八手', ten: 'Bộ Xích, Bát và Thủ', bo: '彳 / 八 / 手 / 扌', tu: 24, vong: 5, mau: '#8a5a14', san: true },
    { id: 'bo-khau', am: 'kǒu', nghia: 'miệng', khoa: 'HSK1-2', bai: 3, file: 'games/bo-khau.html', han: '口', ten: 'Giải mã bộ Khẩu', bo: '口', tu: 32, vong: 5, mau: '#a3133a', san: true },
    { id: 'bo-vi-v2', am: 'wéi · bái · huǒ', nghia: 'vây quanh · trắng · lửa', khoa: 'HSK1-2', bai: 4, file: 'games/bo-vi.html', han: '囗白火', ten: 'Bộ Vi, Bạch và Hỏa', bo: '囗 / 白 / 火 / 灬', tu: 25, vong: 5, mau: '#5b2bc0', san: true },
    { id: 'bo-tho', am: 'tǔ', nghia: 'đất', khoa: 'HSK1-2', bai: 5, file: 'games/bo-tho.html', han: '土', ten: 'Giải mã bộ Thổ', bo: '土', tu: 17, vong: 5, mau: '#8b4a2b', san: true },
    { id: 'bo-moc', am: 'mù', nghia: 'cây, gỗ', khoa: 'HSK1-2', bai: 6, file: 'games/bo-moc.html', han: '木', ten: 'Giải mã bộ Mộc', bo: '木', tu: 16, vong: 5, mau: '#2e6b3a', san: true },
    { id: 'bo-muc-v2', am: 'mù · xué', nghia: 'mắt · học', khoa: 'HSK1-2', bai: 7, file: 'games/bo-muc.html', han: '目学', ten: 'Bộ Mục và Chữ Học', bo: '目 / 学', tu: 19, vong: 5, mau: '#264b7d', san: true },
    { id: 'bo-tam-v2', am: 'xīn · shì · gōng · zì · shēn', nghia: 'tim · kẻ sĩ · cung · mũi · thân', khoa: 'HSK1-2', bai: 8, file: 'games/bo-tam.html', han: '心士弓自身', ten: 'Bộ Tâm, Sĩ, Cung, Tự và Thân', bo: '心 / 忄 / 士 / 弓 / 自 / 身', tu: 21, vong: 5, mau: '#9e2a3a', san: true },
    { id: 'bo-thuy-v2', am: 'shuǐ · lì · guǎng', nghia: 'nước · sức · mái nhà', khoa: 'HSK1-2', bai: 9, file: 'games/bo-thuy.html', han: '水力广', ten: 'Bộ Thủy, Lực và Nghiễm', bo: '水 / 氵 / 力 / 广', tu: 30, vong: 5, mau: '#1f6b8a', san: true },
    { id: 'bo-nhat', am: 'rì', nghia: 'mặt trời, ngày', khoa: 'HSK1-2', bai: 10, file: 'games/bo-nhat.html', han: '日', ten: 'Giải mã bộ Nhật', bo: '日', tu: 14, vong: 5, mau: '#b5501a', san: true },
    { id: 'tuc-dieu-v2', am: 'zú · niǎo · ér', nghia: 'chân · chim · con', khoa: 'HSK1-2', bai: 11, file: 'games/tuc-dieu.html', han: '足鸟儿', ten: 'Bộ Túc, Điểu và Nhi', bo: '足 / ⻊ / 鸟 / 儿', tu: 25, vong: 5, mau: '#0f766e', san: true },
    { id: 'bo-nu', am: 'nǚ', nghia: 'nữ, phụ nữ', khoa: 'HSK1-2', bai: 12, file: 'games/bo-nu.html', han: '女', ten: 'Giải mã bộ Nữ', bo: '女', tu: 17, vong: 5, mau: '#c2185b', san: true },
    { id: 'bo-xa-v2', am: 'chē · lì · wén', nghia: 'xe · đứng · văn', khoa: 'HSK1-2', bai: 13, file: 'games/bo-xa.html', han: '车立文', ten: 'Bộ Xa, Lập và Văn', bo: '车 / 立 / 文', tu: 27, vong: 5, mau: '#1d4ed8', san: true },
    { id: 'chu-hao-v2', am: 'hǎo · bù · tiān', nghia: 'tốt · không · trời', khoa: 'HSK1-2', bai: 14, file: 'games/chu-hao.html', han: '好不天', ten: 'Chữ Hảo, Bất và Thiên', bo: '好 / 不 / 天', tu: 28, vong: 5, mau: '#be185d', san: true },
    { id: 'bo-tu', am: 'zǐ', nghia: 'con', khoa: 'HSK1-2', bai: 15, file: 'games/bo-tu.html', han: '子', ten: 'Giải mã bộ Tử', bo: '子', tu: 15, vong: 5, mau: '#0e7490', san: true },
    { id: 'bang-mien', am: 'bīng · mián', nghia: 'băng · mái nhà', khoa: 'HSK1-2', bai: 16, file: 'games/bang-mien.html', han: '冫宀', ten: 'Bộ Băng và Bộ Miên', bo: '冫 / 宀', tu: 18, vong: 5, mau: '#92400e', san: true },
    { id: 'thao-nguyet', am: 'cǎo · yuè', nghia: 'cỏ · trăng', khoa: 'HSK1-2', bai: 17, file: 'games/thao-nguyet.html', han: '艹月', ten: 'Bộ Thảo đầu và Bộ Nguyệt', bo: '艹 / 月', tu: 23, vong: 5, mau: '#4338ca', san: true },
    { id: 'bo-ngon', am: 'yán', nghia: 'lời nói', khoa: 'HSK1-2', bai: 18, file: 'games/bo-ngon.html', han: '言', ten: 'Giải mã bộ Ngôn', bo: '言 / 讠', tu: 18, vong: 5, mau: '#be123c', san: true },
    { id: 'dai-dien', am: 'dà · diàn', nghia: 'lớn · điện', khoa: 'HSK1-2', bai: 19, file: 'games/dai-dien.html', han: '大电', ten: 'Bộ Đại và Bộ Điện', bo: '大 / 电', tu: 15, vong: 5, mau: '#a16207', san: true },
    { id: 'phu-dien-khuyen', am: 'fù · miàn · quǎn', nghia: 'cha · mặt · chó', khoa: 'HSK1-2', bai: 20, file: 'games/phu-dien-khuyen.html', han: '父面犬', ten: 'Bộ Phụ, Bộ Diện và Bộ Khuyển', bo: '父 / 面 / 犭', tu: 16, vong: 5, mau: '#7e22ce', san: true },
    { id: 'me-vuong-lao', am: 'mǐ · wáng · lǎo', nghia: 'gạo · vua · già', khoa: 'HSK1-2', bai: 21, file: 'games/me-vuong-lao.html', han: '米王耂', ten: 'Bộ Mễ, Bộ Vương và Bộ Lão đầu', bo: '米 / 王 / 耂', tu: 22, vong: 5, mau: '#065f46', san: true },
    { id: 'quai-suoc', am: 'chuò', nghia: 'bước đi', khoa: 'HSK1-2', bai: 22, file: 'games/quai-suoc.html', han: '辶', ten: 'Bộ Quai sước', bo: '辶', tu: 30, vong: 5, mau: '#0e7490', san: true },
    { id: 'kim-tieu-y', am: 'jīn · xiǎo · yī', nghia: 'kim loại · nhỏ · áo', khoa: 'HSK1-2', bai: 23, file: 'games/kim-tieu-y.html', han: '金小衣', ten: 'Bộ Kim, Bộ Tiểu và Bộ Y', bo: '钅 / 小 / 衤', tu: 17, vong: 5, mau: '#a16207', san: true },
    { id: 'ho-dien-mich-nach', am: 'hù · tián · mì · nè', nghia: 'cửa · ruộng · tơ · bệnh', khoa: 'HSK1-2', bai: 24, file: 'games/ho-dien-mich-nach.html', han: '户田糸疒', ten: 'Bộ Hộ, Bộ Điền, Bộ Mịch và Bộ Nạch', bo: '户 / 田 / 纟 / 疒', tu: 27, vong: 5, mau: '#b91c1c', san: true },
    { id: 'thuc-vu-nguu', am: 'shí · yǔ · niú', nghia: 'ăn · mưa · trâu bò', khoa: 'HSK1-2', bai: 25, file: 'games/thuc-vu-nguu.html', han: '食雨牛', ten: 'Bộ Thực, Bộ Vũ và Bộ Ngưu', bo: '饣 / 雨 / 牛', tu: 19, vong: 5, mau: '#c2410c', san: true },
    { id: 'can-boi-kien', am: 'jīn · bèi · jiàn', nghia: 'rìu, khăn · vỏ sò · thấy', khoa: 'HSK1-2', bai: 26, file: 'games/can-boi-kien.html', han: '斤巾贝见', ten: 'Bộ Cân, Bộ Bối và Bộ Kiến', bo: '斤 / 巾 / 贝 / 见', tu: 28, vong: 5, mau: '#334155', san: true },
    { id: 'mon-quynh-dao-luc-nghiem', am: 'mén · jiōng · dāo', nghia: 'cửa · khung · dao', khoa: 'HSK1-2', bai: 27, file: 'games/mon-quynh-dao-luc-nghiem.html', han: '门冂刀', ten: 'Bộ Môn, Quynh và Đao', bo: '门 / 冂 / 刂', tu: 26, vong: 5, mau: '#1d4ed8', san: true },
    { id: 'sinh-truc-lap-van', am: 'shēng · zhú', nghia: 'sinh ra · tre', khoa: 'HSK1-2', bai: 28, file: 'games/sinh-truc-lap-van.html', han: '生竹', ten: 'Bộ Sinh và Trúc', bo: '生 / ⺮', tu: 24, vong: 5, mau: '#15803d', san: true },
    { id: 'phi-khi-huu-nhi-v2', am: 'fēi · qì · yòu · sè', nghia: 'bay · hơi · bàn tay · màu', khoa: 'HSK1-2', bai: 29, file: 'games/phi-khi-huu-nhi.html', han: '飞气又色', ten: 'Bộ Phi, Khí, Hựu và Sắc', bo: '飞 / 非 / 气 / 又 / 色', tu: 24, vong: 5, mau: '#6d28d9', san: true },
    { id: 'phuong-ly-trung-son-si-cung-tu-than', am: 'fāng · lǐ · chóng · shān', nghia: 'phương · làng · sâu · núi', khoa: 'HSK1-2', bai: 30, file: 'games/phuong-ly-trung-son-si-cung-tu-than.html', han: '方里虫山', ten: 'Bộ Phương, Lý, Trùng và Sơn', bo: '方 / 里 / 虫 / 山', tu: 21, vong: 5, mau: '#9a3412', san: true },
    { id: 'hao-bat-thien-thuong-ha', am: 'shàng · xià', nghia: 'trên · dưới', khoa: 'HSK1-2', bai: 31, file: 'games/hao-bat-thien-thuong-ha.html', han: '上下', ten: 'Chữ Thượng và Hạ', bo: '上 / 下', tu: 22, vong: 5, mau: '#0369a1', san: true },
    { id: 'y-nien-diem-thu-mot', am: 'yī · nián · diàn · shū · méi', nghia: 'y · năm · tiệm · sách · không', khoa: 'HSK1-2', bai: 32, file: 'games/y-nien-diem-thu-mot.html', han: '医年店书没', ten: 'Chữ Y, Niên, Điếm, Thư và Một', bo: '医 / 年 / 店 / 书 / 没', tu: 25, vong: 5, mau: '#4d7c0f', san: true },
    { id: 'nhat-na-trung-qua-hoc', am: 'yī · nà · zhōng · guò', nghia: 'một · kia · giữa · qua', khoa: 'HSK1-2', bai: 33, file: 'games/nhat-na-trung-qua-hoc.html', han: '一那中过', ten: 'Chữ Nhất, Na, Trung và Quá', bo: '一 / 那 / 中 / 过', tu: 27, vong: 5, mau: '#a21caf', san: true },
    { id: 'tu-bo-sung-1', am: 'èr · wǒ · nǎ', nghia: 'hai · tôi · nào', khoa: 'HSK1-2', bai: 34, file: 'games/tu-bo-sung-1.html', han: '二我哪', ten: 'Số đếm, đại từ và câu hỏi', bo: '', tu: 24, vong: 5, mau: '#0e7490', san: true },
    { id: 'tu-bo-sung-2', am: 'lái · mǎi · yào', nghia: 'đến · mua · muốn', khoa: 'HSK1-2', bai: 35, file: 'games/tu-bo-sung-2.html', han: '来买要', ten: 'Động từ và từ nối', bo: '', tu: 24, vong: 5, mau: '#b45309', san: true },
    { id: 'tu-bo-sung-3', am: 'dōngxi · gāo', nghia: 'đồ vật · cao', khoa: 'HSK1-2', bai: 36, file: 'games/tu-bo-sung-3.html', han: '东西高', ten: 'Danh từ và tính từ', bo: '', tu: 23, vong: 5, mau: '#7c3aed', san: true },
    // ----- Khóa Tự tin giao tiếp tiếng Trung A (bài 1–9 chỉ học phiên âm) -----
    { id: 'gt-a-01', soCau: 10, am: '', nghia: 'Xưng hô và chào hỏi', khoa: 'GIAOTIEP-A', bai: 1, file: 'games/gt-a-01.html', han: 'nǐ hǎo', ten: 'Xưng hô và chào hỏi', bo: '', tu: 16, vong: 5, mau: '#c2410c', san: true },
    { id: 'gt-a-02', soCau: 10, am: '', nghia: 'Số đếm', khoa: 'GIAOTIEP-A', bai: 2, file: 'games/gt-a-02.html', han: 'yī èr sān', ten: 'Số đếm', bo: '', tu: 24, vong: 5, mau: '#0369a1', san: true },
    { id: 'gt-a-03', soCau: 10, am: '', nghia: 'Động từ thường ngày (phần 1)', khoa: 'GIAOTIEP-A', bai: 3, file: 'games/gt-a-03.html', han: 'qù chī hē', ten: 'Động từ thường ngày (phần 1)', bo: '', tu: 40, vong: 5, mau: '#7c3aed', san: true },
    { id: 'gt-a-04', soCau: 10, am: '', nghia: 'Động từ thường ngày (phần 2)', khoa: 'GIAOTIEP-A', bai: 4, file: 'games/gt-a-04.html', han: 'xuéxí', ten: 'Động từ thường ngày (phần 2)', bo: '', tu: 37, vong: 5, mau: '#0f766e', san: true },
    { id: 'gt-a-05', soCau: 10, am: '', nghia: 'Hình dung từ (phần 1)', khoa: 'GIAOTIEP-A', bai: 5, file: 'games/gt-a-05.html', han: 'hěn máng', ten: 'Hình dung từ (phần 1)', bo: '', tu: 40, vong: 5, mau: '#b45309', san: true },
    { id: 'gt-a-06', soCau: 10, am: '', nghia: 'Hình dung từ (phần 2)', khoa: 'GIAOTIEP-A', bai: 6, file: 'games/gt-a-06.html', han: 'bú tài', ten: 'Hình dung từ (phần 2)', bo: '', tu: 38, vong: 5, mau: '#be185d', san: true },
    { id: 'gt-a-07', soCau: 10, am: '', nghia: 'Lượng từ', khoa: 'GIAOTIEP-A', bai: 7, file: 'games/gt-a-07.html', han: 'liàngcí', ten: 'Lượng từ', bo: '', tu: 36, vong: 5, mau: '#1d4ed8', san: true },
    { id: 'gt-a-08', soCau: 10, am: '', nghia: 'Đại từ nghi vấn', khoa: 'GIAOTIEP-A', bai: 8, file: 'games/gt-a-08.html', han: 'shéi nǎr', ten: 'Đại từ nghi vấn', bo: '', tu: 35, vong: 5, mau: '#0e7490', san: true },
    { id: 'gt-a-09', soCau: 10, am: '', nghia: 'Ôn tập', khoa: 'GIAOTIEP-A', bai: 9, file: 'games/gt-a-09.html', han: 'fùxí', ten: 'Ôn tập', bo: '', tu: 28, vong: 5, mau: '#4d7c0f', san: true },
    { id: 'gt-a-10', soCau: 10, am: '', nghia: 'Gia đình (phần 1)', khoa: 'GIAOTIEP-A', bai: 10, file: 'games/gt-a-10.html', han: 'jiārén', ten: 'Gia đình (phần 1)', bo: '', tu: 42, vong: 5, mau: '#c2410c', san: true },
    { id: 'gt-a-11', soCau: 10, am: '', nghia: 'Gia đình (phần 2)', khoa: 'GIAOTIEP-A', bai: 11, file: 'games/gt-a-11.html', han: 'méiyǒu', ten: 'Gia đình (phần 2)', bo: '', tu: 36, vong: 5, mau: '#9333ea', san: true },
    { id: 'gt-a-12', soCau: 10, am: '', nghia: 'Bạn bè', khoa: 'GIAOTIEP-A', bai: 12, file: 'games/gt-a-12.html', han: 'péngyou', ten: 'Bạn bè', bo: '', tu: 24, vong: 5, mau: '#0d9488', san: true },
    { id: 'gt-a-13', soCau: 10, am: '', nghia: 'Mua bán', khoa: 'GIAOTIEP-A', bai: 13, file: 'games/gt-a-13.html', han: 'duōshao qián', ten: 'Mua bán', bo: '', tu: 55, vong: 5, mau: '#16a34a', san: true },
    { id: 'gt-a-14', soCau: 10, am: '', nghia: 'Con vật', khoa: 'GIAOTIEP-A', bai: 14, file: 'games/gt-a-14.html', han: 'shǔ shénme', ten: 'Con vật', bo: '', tu: 39, vong: 5, mau: '#b91c1c', san: true },
    { id: 'gt-a-15', soCau: 10, am: '', nghia: 'Thời gian', khoa: 'GIAOTIEP-A', bai: 15, file: 'games/gt-a-15.html', han: 'jǐ diǎn', ten: 'Thời gian', bo: '', tu: 53, vong: 5, mau: '#1e40af', san: true },
    { id: 'gt-a-16', soCau: 10, am: '', nghia: 'Thời tiết', khoa: 'GIAOTIEP-A', bai: 16, file: 'games/gt-a-16.html', han: 'tiānqì', ten: 'Thời tiết', bo: '', tu: 51, vong: 5, mau: '#0284c7', san: true },
    { id: 'gt-a-17', soCau: 10, am: '', nghia: 'Một ngày của tôi', khoa: 'GIAOTIEP-A', bai: 17, file: 'games/gt-a-17.html', han: 'měitiān', ten: 'Một ngày của tôi', bo: '', tu: 44, vong: 5, mau: '#ca8a04', san: true },
    { id: 'gt-a-18', soCau: 10, am: '', nghia: 'Giới thiệu bản thân', khoa: 'GIAOTIEP-A', bai: 18, file: 'games/gt-a-18.html', han: 'jièshào', ten: 'Giới thiệu bản thân', bo: '', tu: 43, vong: 5, mau: '#be123c', san: true }
  ]
};
