/* =================================================================
   CẤU HÌNH WEBSITE — Tiếng Trung Cô Giang Phùng
   Nhờ Claude sửa file này, hoặc tự sửa trên GitHub (bấm ✏️), rồi lưu.
   ================================================================= */
window.TTGP = {
  ten: 'Tiếng Trung Cô Giang Phùng',

  // Địa chỉ "Ứng dụng web" lấy từ Google Apps Script (bắt đầu bằng https://script.google.com/...).
  // Để trống '' = CHẾ ĐỘ THỬ: ai cũng vào học được, điểm không gửi về cho cô.
  mayChu: '',

  // Thông tin liên hệ ở cuối trang (để trống '' thì mục đó không hiện):
  zalo: '',        // ví dụ: '0912345678'
  facebook: '',    // ví dụ: 'https://facebook.com/tiengtrungcogiangphung'
  dienThoai: '',   // ví dụ: '0912 345 678'
  email: '',       // ví dụ: 'cogiangphung@gmail.com'

  // Mỗi vòng phải đạt ít nhất bao nhiêu % thì tính là "đã qua".
  // Qua đủ 5 vòng của một bài thì bài tiếp theo trong khóa mới mở.
  // (Nhớ sửa cả DIEM_QUA trong Apps Script cho giống.)
  diemQua: 70,

  /* CÁC KHÓA HỌC
     "ma" phải giống mã cô ghi ở cột "Khóa học" trong trang tính HocVien.
     Học viên chỉ thấy những khóa có mã trong ô của mình.               */
  KHOA: [
    { ma: 'HSK12', ten: 'Khóa HSK 1–2 · Nền tảng', moTa: 'Từ vựng HSK 1 và 2, học theo bộ thủ' }
    // Mở khóa mới sau này, ví dụ:
    // , { ma: 'HSK3', ten: 'Khóa HSK 3 · Trung cấp', moTa: 'Từ vựng HSK 3' }
  ],

  /* DANH SÁCH BÀI HỌC (theo thứ tự trong từng khóa)
     khoa: mã khóa · bai: số thứ tự bài trong khóa
     san: true  = đã có game · san: false = hiện thẻ "Sắp ra mắt"        */
  GAMES: [
    { id: 'bo-nhan', khoa: 'HSK12', bai: 1, file: 'games/bo-nhan.html', han: '人', ten: 'Giải mã bộ Nhân', bo: '人 / 亻', tu: 21, vong: 5, mau: '#7b4bc4', san: true },
    { id: 'bo-khau', khoa: 'HSK12', bai: 2, han: '口', ten: 'Giải mã bộ Khẩu', bo: '口', mau: '#c8202f', san: false },
    { id: 'bo-thuy', khoa: 'HSK12', bai: 3, han: '氵', ten: 'Giải mã bộ Thủy', bo: '水 / 氵', mau: '#1f6fb2', san: false },
    { id: 'bo-moc', khoa: 'HSK12', bai: 4, han: '木', ten: 'Giải mã bộ Mộc', bo: '木', mau: '#3d7a3a', san: false },
    { id: 'bo-nu', khoa: 'HSK12', bai: 5, han: '女', ten: 'Giải mã bộ Nữ', bo: '女', mau: '#c2477d', san: false },
    { id: 'bo-tam', khoa: 'HSK12', bai: 6, han: '心', ten: 'Giải mã bộ Tâm', bo: '心 / 忄', mau: '#d2691e', san: false }
  ]
};
