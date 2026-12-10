/* Phần dùng chung: tài khoản học viên và gửi điểm về Google Trang tính.
   Cô không cần sửa file này. */
(function () {
  var C = window.TTGP || {};
  var PHIEN = 'ttgp-phien', CHO = 'ttgp-cho-gui', dangGui = false;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function api(body) {
    return fetch(C.mayChu, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' })
      .then(function (r) { return r.json(); });
  }
  window.TK = {
    canDangNhap: function () { return !!C.mayChu; },
    phien: function () {
      var p = get(PHIEN), m = p && String(p.hetHan || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (m && new Date() >= new Date(+m[3], +m[2] - 1, +m[1] + 1)) { set(PHIEN, null); return null; }  // hết hạn: đăng xuất
      return p;
    },
    dangNhap: function (ma, mk) {
      return api({ action: 'login', ma: ma, mk: mk }).then(function (r) {
        if (r.ok) {
          set(PHIEN, { ma: r.ma, ten: r.ten, lop: r.lop, token: r.token, hetHan: r.hetHan || '' });
          // điểm chưa gửi được của chính em này: gắn phiên mới để gửi lại
          set(CHO, (get(CHO) || []).map(function (it) { if (String(it.ma).toLowerCase() === String(r.ma).toLowerCase()) it.token = r.token; return it; }));
        }
        return r;
      });
    },
    dangXuat: function () { set(PHIEN, null); },
    khoaTienDo: function () { var p = get(PHIEN); return 'ttgp-tien-do' + (p ? '-' + String(p.ma).toLowerCase() : ''); },
    choGui: function () { return (get(CHO) || []).length; },
    /* trả về: 'ok' | 'mang' (chưa gửi được, sẽ gửi lại) | 'phien' (cần đăng nhập lại) | 'khong' (chế độ thử) */
    guiDiem: function (d) {
      var p = get(PHIEN);
      if (!C.mayChu || !p) return Promise.resolve('khong');
      var q = get(CHO) || [];
      d.ma = p.ma; d.token = p.token; d.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      q.push(d); set(CHO, q.slice(-60));
      return this.guiHangCho();
    },
    guiHangCho: function () {
      var self = this;
      if (!C.mayChu || dangGui) return Promise.resolve('mang');
      var q = get(CHO) || [];
      if (!q.length) return Promise.resolve('ok');
      dangGui = true;
      var con = [], kq = 'ok';
      return q.reduce(function (p, it) {
        return p.then(function () {
          return api(Object.assign({ action: 'score' }, it)).then(function (r) {
            if (!r.ok) { con.push(it); kq = r.loi === 'PHIEN' ? 'phien' : (kq === 'phien' ? kq : 'mang'); }
          }).catch(function () { con.push(it); if (kq === 'ok') kq = 'mang'; });
        });
      }, Promise.resolve()).then(function () {
        set(CHO, con); dangGui = false;
        if (kq === 'phien') self.dangXuat();
        return kq;
      });
    }
  };
})();
