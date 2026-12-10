/* =================================================================
   CẤU HÌNH WEBSITE — Tiếng Trung Cô Giang Phùng
   Cô chỉ cần sửa file này (mở bằng Notepad), lưu lại, rồi tải
   thư mục lên Netlify như cũ.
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

  /* DANH SÁCH BÀI HỌC
     Thêm bài mới: chép file game vào thư mục "games", rồi thêm một dòng vào đây.
     san: true  = đã có game, học viên vào học được
     san: false = hiện thẻ "Sắp ra mắt"                                  */
  GAMES: [
    { id: 'bo-nhan', bai: 1, file: 'games/bo-nhan.html', han: '人', ten: 'Giải mã bộ Nhân', bo: '人 / 亻', tu: 21, vong: 6, cap: ['HSK 1', 'HSK 2'], mau: '#7b4bc4', san: true },
    { id: 'bo-khau', han: '口', ten: 'Giải mã bộ Khẩu', bo: '口', cap: ['HSK 1', 'HSK 2'], mau: '#c8202f', san: false },
    { id: 'bo-thuy', han: '氵', ten: 'Giải mã bộ Thủy', bo: '水 / 氵', cap: ['HSK 1', 'HSK 2'], mau: '#1f6fb2', san: false },
    { id: 'bo-moc', han: '木', ten: 'Giải mã bộ Mộc', bo: '木', cap: ['HSK 1', 'HSK 2'], mau: '#3d7a3a', san: false },
    { id: 'bo-nu', han: '女', ten: 'Giải mã bộ Nữ', bo: '女', cap: ['HSK 1', 'HSK 2'], mau: '#c2477d', san: false },
    { id: 'bo-tam', han: '心', ten: 'Giải mã bộ Tâm', bo: '心 / 忄', cap: ['HSK 2'], mau: '#d2691e', san: false }
  ]
};
