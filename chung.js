/* Phần dùng chung: tài khoản học viên và gửi điểm về Google Trang tính.
   Cô không cần sửa file này. */
(function () {
  var C = window.TTGP || {};
  var PHIEN = 'ttgp-phien', CHO = 'ttgp-cho-gui', dangGui = false;
  var VONG = [0, 1, 2, 3, 5];   // các vòng phải qua để hoàn thành 1 bài
  function capNhatTienDo(td, sn, tt) { var p = get(PHIEN); if (p && td) { p.tienDo = td; if (sn != null) p.soNgay = +sn || 0; if (tt) p.tt = tt; set(PHIEN, p); } }
  function homNayVN() { return new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); }   // ngày theo giờ Việt Nam
  function luiNgay(s, n) { var p = s.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - n)).toISOString().slice(0, 10); }
  function homNay(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} if (k === PHIEN) duPhong(v); }
  /* bản dự phòng của phiên đăng nhập (cookie + IndexedDB): điện thoại xóa bộ nhớ trang thì vẫn khôi phục được */
  var CK = 'ttgp_p';
  function duPhong(v) {
    var m = v && v.ma && v.token ? { ma: String(v.ma).toLowerCase(), token: v.token } : null;
    try { document.cookie = CK + '=' + (m ? encodeURIComponent(JSON.stringify(m)) + '; Max-Age=34560000' : '; Max-Age=0') + '; Path=/; SameSite=Lax; Secure'; } catch (e) {}
    idb(function (st) { m ? st.put(m, 'phien') : st.delete('phien'); });
  }
  function idb(fn, doc) {
    try {
      var rq = indexedDB.open('ttgp', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('kv'); };
      rq.onsuccess = function () { try { var tx = rq.result.transaction('kv', doc ? 'readonly' : 'readwrite'); fn(tx.objectStore('kv')); } catch (e) { if (doc) doc(null); } };
      rq.onerror = function () { if (doc) doc(null); };
    } catch (e) { if (doc) doc(null); }
  }
  function tuDuPhong(m) {   // dựng lại phiên từ bản dự phòng; tiến độ sẽ được tải lại từ trang tính
    if (!m || !m.ma || !m.token) return false;
    try { localStorage.setItem(PHIEN, JSON.stringify({ ma: m.ma, ten: '', lop: '', khoa: [], tienDo: {}, soNgay: 0, ngay: [], token: m.token, hetHan: '', tt: null, khoiPhuc: 1 })); return true; } catch (e) { return false; }
  }
  /* chẩn đoán vì sao điện thoại không nhớ đăng nhập: ghi lại tình trạng bộ nhớ lúc mở trang (gửi kèm khi đăng nhập) */
  var CD0 = {};
  try {
    CD0 = { ls: localStorage.getItem('ttgp-tb') ? 1 : 0, ph: localStorage.getItem(PHIEN) ? 1 : 0, ck: /(?:^|; )ttgp_tb=/.test(document.cookie) ? 1 : 0, cp: /(?:^|; )ttgp_p=/.test(document.cookie) ? 1 : 0,
      sa: (navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches)) ? 1 : 0,
      ref: String(document.referrer || '').slice(0, 60), dn: /[?#&]dn=/.test(location.href) ? 1 : 0, ua: String(navigator.userAgent || '').slice(0, 180) };
  } catch (e) { CD0 = { loi: String(e).slice(0, 80) }; }
  try { if (!localStorage.getItem(PHIEN)) { var ck = document.cookie.match(/(?:^|; )ttgp_p=([^;]*)/); if (ck) tuDuPhong(JSON.parse(decodeURIComponent(ck[1]))); } } catch (e) {}
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(function (x) { if (!x) navigator.storage.persist(); }); } catch (e) {}
  /* nhận diện thiết bị (giới hạn số thiết bị mỗi tài khoản): mã riêng lưu lâu dài + đặc điểm máy (cùng 1 điện thoại thì Chrome, Safari, Zalo vẫn tính là 1 máy) */
  function thietBi() {
    var id = '';
    try { id = localStorage.getItem('ttgp-tb') || ''; } catch (e) {}
    if (!id) { var mc = document.cookie.match(/(?:^|; )ttgp_tb=([A-Za-z0-9]+)/); if (mc) id = mc[1]; }
    if (!id) { id = ''; for (var i = 0; i < 16; i++) id += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36)); }
    try { localStorage.setItem('ttgp-tb', id); } catch (e) {}
    try { document.cookie = 'ttgp_tb=' + id + '; Max-Age=34560000; Path=/; SameSite=Lax; Secure'; } catch (e) {}
    var ua = navigator.userAgent || '', sc = window.screen || {}, a = Math.min(sc.width || 0, sc.height || 0), b = Math.max(sc.width || 0, sc.height || 0);
    var os = /iPhone|iPod/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'Mac' : 'Khác';
    var dd = os === 'Windows' || os === 'Mac' ? '' : '|' + (window.devicePixelRatio || 1).toFixed(2);
    var md = (ua.match(/Android [\d.]+; ([^;)]+)\)/) || [])[1]; if (md === 'K') md = '';
    return { id: id, fp: os + '|' + a + 'x' + b + dd + '|' + (navigator.hardwareConcurrency || 0) + '|' + (navigator.maxTouchPoints || 0), ten: os + (md ? ' ' + md : '') };
  }
  function api(body) {
    try { body.tb = thietBi(); } catch (e) {}
    return fetch(C.mayChu, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' })
      .then(function (r) { return r.json(); });
  }
  /* cô đã xóa kết quả của em (trên trang tính): xóa luôn tiến độ lưu trên máy này để học lại từ đầu */
  function apDungXoa(ma, xl) {
    if (!ma || !xl) return; ma = String(ma).trim().toLowerCase();
    var K = 'ttgp-xoa-' + ma; try { if (localStorage.getItem(K) === String(xl)) return; } catch (e) { return; }
    try {
      var bo = [], i, k;
      for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (/^ttgp-(tien-do|on|vong-|tu-|huy2|kc)/.test(k) && k.slice(-ma.length - 1) === '-' + ma) bo.push(k); }
      bo.forEach(function (k) { localStorage.removeItem(k); });
      set(CHO, (get(CHO) || []).filter(function (it) { return String(it.ma).toLowerCase() !== ma; }));
      localStorage.setItem(K, String(xl));
    } catch (e) {}
  }
  window.TK = {
    canDangNhap: function () { return !!C.mayChu; },
    phien: function () {
      var p = get(PHIEN), m = p && String(p.hetHan || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (m && new Date() >= new Date(+m[3], +m[2] - 1, +m[1] + 1)) { set(PHIEN, null); return null; }  // hết hạn: đăng xuất
      return p;
    },
    dangNhap: function (ma, mk) {
      var cd = CD0; try { cd.idb = TK._idb; } catch (e) {}
      return api({ action: 'login', ma: ma, mk: mk, cd: cd }).then(function (r) {
        if (r.ok) {
          apDungXoa(r.ma, r.xoaLuc);
          set(PHIEN, { ma: r.ma, ten: r.ten, lop: r.lop, khoa: r.khoa || [], tienDo: r.tienDo || {}, soNgay: +r.soNgay || 0, ngay: r.ngay || [], token: r.token, hetHan: r.hetHan || '', tt: r.thanhTich || null });
          if (r.onTap !== undefined) window.TK.tronOn(r.onTap);
          // điểm chưa gửi được của chính em này: gắn phiên mới để gửi lại
          set(CHO, (get(CHO) || []).map(function (it) { if (String(it.ma).toLowerCase() === String(r.ma).toLowerCase()) it.token = r.token; return it; }));
        }
        return r;
      });
    },
    /* đăng nhập bằng link riêng (…/#dn=gmail~mã): không cần gõ mật khẩu, mở trong Zalo cũng vào được */
    dangNhapLink: function (ma, token) {
      return api({ action: 'sync', ma: ma, token: token }).then(function (r) {
        if (r.ok) {
          apDungXoa(ma, r.xoaLuc);
          set(PHIEN, { ma: String(ma).trim().toLowerCase(), ten: r.ten, lop: '', khoa: r.khoa || [], tienDo: r.tienDo || {}, soNgay: +r.soNgay || 0, ngay: r.ngay || [], token: token, hetHan: r.hetHan || '', tt: r.thanhTich || null });
          if (r.onTap !== undefined) window.TK.tronOn(r.onTap);
          set(CHO, (get(CHO) || []).map(function (it) { if (String(it.ma).toLowerCase() === String(ma).toLowerCase()) it.token = token; return it; }));
        }
        return r;
      });
    },
    linkRieng: function () {
      var p = get(PHIEN); if (!p || !p.token) return '';
      return location.origin + location.pathname.replace(/[^\/]*$/, '').replace(/\/games\/$/, '/') + '#dn=' + encodeURIComponent(String(p.ma).toLowerCase()) + '~' + p.token;
    },
    dangXuat: function () { set(PHIEN, null); },
    /* điện thoại đã xóa phiên: lấy lại từ IndexedDB (nếu còn) */
    khoiPhuc: function () {
      if (get(PHIEN)) return Promise.resolve(false);
      return new Promise(function (ok) {
        var xong = false, t = setTimeout(function () { if (!xong) { xong = true; ok(false); } }, 1500);
        idb(function (st) { var r = st.get('phien'); r.onsuccess = function () { try { TK._idb = r.result ? 1 : 0; } catch (e) {} if (xong) return; xong = true; clearTimeout(t); ok(!get(PHIEN) && tuDuPhong(r.result)); }; r.onerror = function () { if (!xong) { xong = true; ok(false); } }; }, function () { if (!xong) { xong = true; ok(false); } });
      });
    },
    /* lấy tiến độ mới nhất từ trang tính của cô (học trên máy khác cũng được cập nhật) */
    dongBo: function () {
      var p = this.phien(), self = this;
      if (!C.mayChu || !p || !p.token) return Promise.resolve('bo-qua');
      return api({ action: 'sync', ma: p.ma, token: p.token }).then(function (r) {
        if (r.ok) {
          var q = get(PHIEN); if (!q) return 'bo-qua';
          apDungXoa(q.ma, r.xoaLuc);
          q.tienDo = r.tienDo || {}; q.soNgay = +r.soNgay || 0; q.khoa = r.khoa || q.khoa; q.hetHan = r.hetHan || ''; if (r.ten) q.ten = r.ten;
          if (r.ngay) q.ngay = r.ngay;
          if (r.thanhTich) q.tt = r.thanhTich;
          set(PHIEN, q);
          if (r.onTap !== undefined) self.tronOn(r.onTap);
          return 'ok';
        }
        if (r.loi === 'PHIEN') { self.dangXuat(); return 'phien'; }
        return 'loi';
      }).catch(function () { return 'mang'; });
    },
    VONG: VONG,
    /* ---------- Góc ôn tập: ghi lại từ đúng / sai của mọi bài ----------
       w[chu] = [phiên âm, nghĩa, mã bài, số lần sai, số lần đúng, chuỗi đúng liên tiếp, thời điểm]
       d = các ngày em có học (yyyy-mm-dd)                                   */
    khoaOn: function () { var p = get(PHIEN); return 'ttgp-on' + (p ? '-' + String(p.ma).toLowerCase() : ''); },
    onTap: function () { var o = get(this.khoaOn()) || {}; o.w = o.w || {}; o.d = o.d || []; return o; },
    ghiOn: function (bai, items) {
      var o = this.onTap(), now = Date.now();
      (items || []).forEach(function (it) {
        if (!it || !it.chu) return;
        var e = o.w[it.chu] || [it.am || '', it.nghia || '', bai, 0, 0, 0, 0];
        if (it.am) e[0] = it.am; if (it.nghia) e[1] = it.nghia; if (bai && bai !== 'on-tap') e[2] = bai;
        if (it.ok) { e[4]++; e[5]++; } else { e[3]++; e[5] = 0; }
        e[6] = now; o.w[it.chu] = e;
      });
      var hn = homNay(); if (o.d.indexOf(hn) < 0) o.d.push(hn);
      o.d = o.d.slice(-400); o.ban = 1;
      set(this.khoaOn(), o);
      return this.guiOn();
    },
    /* gộp dữ liệu ôn tập từ trang tính (máy khác) với máy này: lấy bản mới hơn của từng từ */
    tronOn: function (sv) {
      var o = this.onTap(), khac = false, k;
      sv = sv || {}; var sw = sv.w || {};
      for (k in sw) { if (!o.w[k] || (+o.w[k][6] || 0) < (+sw[k][6] || 0)) o.w[k] = sw[k]; }
      for (k in o.w) { if (!sw[k] || (+sw[k][6] || 0) < (+o.w[k][6] || 0)) khac = true; }
      (sv.d || []).forEach(function (x) { if (o.d.indexOf(x) < 0) o.d.push(x); });
      o.d.forEach(function (x) { if ((sv.d || []).indexOf(x) < 0) khac = true; });
      o.d.sort(); if (khac) o.ban = 1; else delete o.ban;
      set(this.khoaOn(), o);
      if (khac) this.guiOn();
    },
    guiOn: function () {
      var p = get(PHIEN), o = this.onTap(), self = this;
      if (!C.mayChu || !p || !p.token || !o.ban) return Promise.resolve('bo-qua');
      var gui = { w: o.w, d: o.d.slice(-400) };
      return api({ action: 'on', ma: p.ma, token: p.token, onTap: gui }).then(function (r) {
        if (r.ok) { var q = self.onTap(); delete q.ban; set(self.khoaOn(), q); return 'ok'; }
        return 'loi';
      }).catch(function () { return 'mang'; });
    },
    /* phân loại từ: tot = đã nhớ tốt · can = cần ôn lại · haySai = hay trả lời sai */
    phanLoai: function () {
      var w = this.onTap().w, tot = [], can = [], haySai = [], k;
      for (k in w) {
        var e = w[k], it = { chu: k, am: e[0], nghia: e[1], bai: e[2], sai: +e[3] || 0, dung: +e[4] || 0, chuoi: +e[5] || 0, t: +e[6] || 0 };
        if (it.sai > 0 && it.chuoi < 2) { can.push(it); if (it.sai >= 2) haySai.push(it); }
        else if (it.dung > 0) tot.push(it);
      }
      can.sort(function (a, b) { return (b.sai - a.sai) || (a.chuoi - b.chuoi) || (a.t - b.t); });
      return { tot: tot, can: can, haySai: haySai };
    },
    /* các ngày đã học (trên máy này + trang tính) và chuỗi ngày liên tiếp */
    ngayHoc: function () {
      var ngay = {}, p = get(PHIEN), P = get(this.khoaTienDo()) || {}, k;
      this.onTap().d.forEach(function (x) { ngay[x] = 1; });
      ((p && p.ngay) || []).forEach(function (x) { ngay[x] = 1; });
      for (k in P) ((P[k] && P[k].lichSu) || []).forEach(function (h) { if (h && h.t) ngay[homNay(new Date(h.t))] = 1; });
      return ngay;
    },
    /* ---------- Kim cương · chuỗi ngày · huy hiệu: do máy chủ tính ---------- */
    thanhTich: function () { var p = get(PHIEN); return (p && p.tt) || null; },
    baoVe: function () {           // dùng kim cương để giữ chuỗi cho ngày hôm qua
      var p = get(PHIEN);
      if (!C.mayChu || !p || !p.token) return Promise.resolve({ ok: false });
      return api({ action: 'baove', ma: p.ma, token: p.token }).then(function (r) {
        if (r.thanhTich) { var q = get(PHIEN); if (q) { q.tt = r.thanhTich; set(PHIEN, q); } }
        if (r.loi === 'PHIEN') window.TK.dangXuat();
        return r;
      }).catch(function () { return { ok: false, loi: 'Chưa kết nối được, em thử lại sau nhé.' }; });
    },
    homNayVN: homNayVN,
    luiNgay: luiNgay,
    chuoiNgay: function () {
      var tt = this.thanhTich();
      if (tt && tt.ngay) {          // chuỗi chính thức: các ngày máy chủ đã ghi nhận (giờ Việt Nam)
        var co = {}, d = homNayVN(), m = 0;
        tt.ngay.forEach(function (x) { co[x] = 1; });
        var hn = !!co[d]; if (!hn) d = luiNgay(d, 1);
        while (co[d]) { m++; d = luiNgay(d, 1); }
        return { chuoi: m, homNay: hn, tong: tt.ngay.length, cuoi: tt.ngay[tt.ngay.length - 1] || '' };
      }
      var ngay = this.ngayHoc(), d = new Date(), n = 0, homnay = !!ngay[homNay(d)];
      if (!homnay) d.setDate(d.getDate() - 1);
      while (ngay[homNay(d)]) { n++; d.setDate(d.getDate() - 1); }
      var ds = Object.keys(ngay).sort(), cuoi = ds[ds.length - 1] || '';
      return { chuoi: n, homNay: homnay, tong: ds.length, cuoi: cuoi };
    },
    /* điểm cao nhất từng vòng của 1 bài: gộp dữ liệu từ trang tính và trên máy này */
    tienDo: function (id) {
      var p = get(PHIEN), out = {}, a = (p && p.tienDo && p.tienDo[id]) || {}, b = ((get(this.khoaTienDo()) || {})[id] || {}).vong || {}, k;
      for (k in a) out[k] = Math.max(out[k] || 0, +a[k] || 0);
      for (k in b) out[k] = Math.max(out[k] || 0, +b[k] || 0);
      return out;
    },
    soVongQua: function (id) { var t = this.tienDo(id), d = C.diemQua || 70, dv = C.diemQuaVong || {}; return VONG.filter(function (v) { return (t[v] || 0) >= (dv[v] != null ? dv[v] : d); }).length; },
    hoanThanh: function (id) { return this.soVongQua(id) === VONG.length; },
    /* số ngày em đã học: lấy số lớn hơn giữa trang tính và lịch sử trên máy này */
    soNgay: function () {
      var p = get(PHIEN), P = get(this.khoaTienDo()) || {}, ngay = {}, k;
      for (k in P) ((P[k] && P[k].lichSu) || []).forEach(function (h) { if (h && h.t) { var d = new Date(h.t); ngay[d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate()] = 1; } });
      return Math.max(Object.keys(ngay).length, Object.keys(this.ngayHoc()).length, (p && +p.soNgay) || 0);
    },
    coKhoa: function (ma) {          // học viên có được học khóa này không
      if (!C.mayChu) return true;
      var p = get(PHIEN); if (!p) return false;
      var g = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };   // HSK1-2 = HSK12
      return (p.khoa || []).map(g).indexOf(g(ma)) >= 0;
    },
    baiTruoc: function (g) {         // bài phải hoàn thành trước bài g: bài đầu tiên phía trước còn chưa xong (để học lại bài có thêm từ); hết thì là bài liền trước
      if (!g || !g.bai || g.bai <= 1 || g.phatAm) return null;   // bài phát âm luôn mở
      var self = this, ds = (C.GAMES || []).filter(function (x) { return x.khoa === g.khoa && x.san && !x.phatAm && x.bai < g.bai; }).sort(function (a, b) { return a.bai - b.bai; });
      for (var i = 0; i < ds.length; i++) if (!self.hoanThanh(ds[i].id)) return ds[i];
      return ds.length ? ds[ds.length - 1] : null;
    },
    moKhoa: function (g) {   // bài em đã làm qua (dù cô đổi thứ tự bài) thì luôn mở
      if (g && g.id && (this.hoanThanh(g.id) || this.soVongQua(g.id) > 0)) return true;
      var t = this.baiTruoc(g); return !t || this.hoanThanh(t.id);
    },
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
            if (r.ok && r.tienDo) capNhatTienDo(r.tienDo, r.soNgay, r.thanhTich);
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

  /* Mỗi vòng hỏi SO_CAU câu (mặc định 15). Ưu tiên từ chưa hỏi ở các vòng khác, hết từ mới mới lặp lại.
     Nhóm từ của mỗi vòng được giữ cố định: chơi lại vòng nào thì gặp đúng nhóm từ của vòng đó.
     Áp dụng cho mọi game có chế độ "mỗi lượt N từ" (thay hàm pickWords của game). */
  document.addEventListener('DOMContentLoaded', function () {
    try {
      if (typeof window.pickWords !== 'function' || typeof W === 'undefined' || typeof DATA === 'undefined') return;
      var maG = (DATA.settings && DATA.settings.maGame) || '', gC = (C.GAMES || []).filter(function (g) { return g.id === maG; })[0] || {};
      var goc = window.pickWords, SO_CAU = +gC.soCau || +C.soCauMoiVong || 15;   // số câu mỗi vòng: riêng từng bài (soCau trong cau-hinh.js) hoặc mặc định 15
      window.pickWords = function (n) {
        try {
          var m = (typeof mode !== 'undefined') ? mode : -1, k = VONG.indexOf(m);
          if (k < 0) return goc(n);
          if (m === 5) {         // Luyện nói (mọi khóa): chỉ câu và từ từ 2 âm tiết trở lên, bỏ từ 1 âm tiết vì máy khó nhận giọng
            var tron5 = function (a) { for (var x = a.length - 1; x > 0; x--) { var y = Math.floor(Math.random() * (x + 1)), z = a[x]; a[x] = a[y]; a[y] = z; } return a; };
            var cau = [], hai = [], mot = [];
            W.forEach(function (w, i) { var sc = String(w.chu).replace(/[^\u3400-\u9fff]/g, '').length; (/[。？！?!，,]/.test(w.chu) || sc >= 4 ? cau : sc >= 2 ? hai : mot).push(i); });
            var ds5 = tron5(cau).concat(tron5(hai), cau.length + hai.length ? [] : tron5(mot)).slice(0, SO_CAU);
            try { var SK5 = seenKey(), st5 = JSON.parse(localStorage.getItem(SK5)) || {}; ds5.forEach(function (i) { st5[W[i].chu] = (st5[W[i].chu] || 0) + 1; }); localStorage.setItem(SK5, JSON.stringify(st5)); } catch (e) {}
            return tron5(ds5);
          }
          var p = get(PHIEN), ma = (DATA.settings && DATA.settings.maGame) || 'game';
          var K = 'ttgp-vong-' + ma + (p ? '-' + String(p.ma).toLowerCase() : '');
          var dau = W.map(function (w) { return w.chu; }).join('|'), c = get(K);
          if (!c || c.h !== dau || !c.g) c = { h: dau, g: {} };             // bài đổi từ thì chia lại
          var ds = c.g[m];
          if (!ds || ds.length !== Math.min(SO_CAU, W.length) || ds.some(function (i) { return i >= W.length; })) {
            var dem = W.map(function () { return 0; });
            Object.keys(c.g).forEach(function (v) { if (+v !== m) (c.g[v] || []).forEach(function (i) { if (i < dem.length) dem[i]++; }); });
            var o = W.map(function (_, i) { return i; });
            for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; }
            o.sort(function (x, y) { return dem[x] - dem[y]; });               // từ chưa hỏi ở vòng khác lên trước
            ds = o.slice(0, Math.min(SO_CAU, W.length));
            c.g[m] = ds; set(K, c);
          }
          try { var SK = seenKey(), st = JSON.parse(localStorage.getItem(SK)) || {}; ds.forEach(function (i) { st[W[i].chu] = (st[W[i].chu] || 0) + 1; }); localStorage.setItem(SK, JSON.stringify(st)); } catch (e) {}
          return ds.slice();
        } catch (e) { return goc(n); }
      };
      if (typeof window.khopTu === 'function') {   // vòng 5 luyện nói: câu dài chấm dễ hơn (máy nghe sai 1–2 chữ vẫn tính đúng)
        var gocK = window.khopTu;
        var soNam = function (a) {   // 1987年 -> 一九八七年; 9:30 -> 九点三十; còn lại để hàm cũ đổi số
          var D = '零一二三四五六七八九';
          a = String(a || '').replace(/(\d{4})(?=\s*年)/g, function (m) { return m.split('').map(function (c) { return D[+c]; }).join(''); });
          a = a.replace(/(\d{1,2})[:：](\d{2})/g, function (m, h, p) { return h + '点' + (+p === 30 ? '半' : +p ? p + '分' : ''); });
          return typeof soSangChu === 'function' ? soSangChu(a) : a;
        };
        var giong = function (x, y, am) { try { return typeof cungAm === 'function' ? cungAm(x, y, am) : x === y; } catch (e) { return x === y; } };
        var khopCau = function (alts) {
          var w = W[order[q]], sach = function (z) { return String(z || '').replace(/[\s\p{P}\p{S}A-Za-z0-9]/gu, ''); };
          var t = sach(w.chu); if (t.length < 4) return false;
          var ams = null; try { ams = tachAm(w.phienAm, t.length); } catch (e) {}
          var can = t.length >= 8 ? 0.75 : 0.8;
          return alts.some(function (a) {
            var h = sach(soNam(a)); if (!h || h.length > t.length * 2 + 4) return false;
            var n = h.length, m = t.length, P = new Array(m + 1).fill(0), C;
            for (var i = 1; i <= n; i++) { C = [0]; for (var j = 1; j <= m; j++) C[j] = giong(h[i - 1], t[j - 1], ams && ams[j - 1]) ? P[j - 1] + 1 : Math.max(P[j], C[j - 1]); P = C; }
            return P[m] / m >= can;
          });
        };
        window.khopTu = function (alts) {
          if (gocK(alts)) return true;
          try { return khopCau((alts || []).concat((alts || []).map(soNam))); } catch (e) { return false; }
        };
      }
      if (typeof window.start === 'function') {   // vòng 5 luôn lấy câu / từ 2 âm tiết, kể cả khi chọn "Ôn tập cả bài"; vẫn tính điểm như thường
        var gocS = window.start;
        window.start = function (m, subset) {
          if (m !== 5) return gocS.apply(this, arguments);
          if (subset && subset.length) return gocS.call(this, m, subset);
          var giu; try { giu = scopeAll; scopeAll = false; } catch (e) {}
          try { return gocS.call(this, m); } finally { try { if (giu !== undefined) scopeAll = giu; } catch (e) {} }
        };
      }
      if (typeof window.renderScope === 'function') {
        var gocR = window.renderScope;
        window.renderScope = function () { gocR.apply(this, arguments); var b = document.getElementById('scRand'); if (b) b.textContent = '🎯 Mỗi vòng ' + Math.min(SO_CAU, W.length) + ' câu'; };
        try { window.renderScope(); } catch (e) {}
      }
    } catch (e) {}
  });
})();
