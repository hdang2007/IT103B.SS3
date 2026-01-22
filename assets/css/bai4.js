// ===== BIẾN THỐNG KÊ =====
let tongSoSach = 0;
let soSachMat = 0;
let soSachHetHang = 0;
let soSachTonNhieu = 0;
let soSachTonBinhThuong = 0;

// ===== VÒNG LẶP KIỂM KÊ CHÍNH =====
while (true) {
  let tiepTuc = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (tiepTuc === null) break;

  tiepTuc = tiepTuc.trim().toLowerCase();

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  // ===== NHẬP THÔNG TIN SÁCH =====
  let maSach;
  while (true) {
    maSach = prompt("Nhập mã sách (không được để trống):");
    if (maSach && maSach.trim() !== "") break;
    alert("Mã sách không hợp lệ!");
  }

  let tenSach = prompt("Nhập tên sách:");

  let soLuong;
  while (true) {
    soLuong = Number(prompt("Nhập số lượng thực tế trong kho (≥ 0):"));
    if (Number.isInteger(soLuong) && soLuong >= 0) break;
    alert("Số lượng không hợp lệ!");
  }

  let tinhTrang;
  while (true) {
    tinhTrang = Number(
      prompt("Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất")
    );
    if (tinhTrang === 1 || tinhTrang === 2) break;
    alert("Tình trạng không hợp lệ!");
  }

  tongSoSach++;

  // ===== XỬ LÝ NGHIỆP VỤ (THEO THỨ TỰ ƯU TIÊN) =====
  if (tinhTrang === 2) {
    console.log(maSach + " - " + tenSach + ": SÁCH MẤT");
    soSachMat++;
  }
  else if (tinhTrang === 1 && soLuong === 0) {
    console.log(maSach + " - " + tenSach + ": SÁCH HẾT HÀNG");
    soSachHetHang++;
  }
  else if (tinhTrang === 1 && soLuong >= 10) {
    console.log(maSach + " - " + tenSach + ": SÁCH TỒN KHO NHIỀU");
    soSachTonNhieu++;
  }
  else if (tinhTrang === 1 && soLuong >= 1 && soLuong <= 9) {
    console.log(maSach + " - " + tenSach + ": SÁCH TỒN KHO BÌNH THƯỜNG");
    soSachTonBinhThuong++;
  }
}

// ===== BÁO CÁO CUỐI PHIÊN =====
console.log("===== BÁO CÁO KIỂM KÊ =====");
console.log("Tổng số sách đã kiểm kê: " + tongSoSach + " cuốn");
console.log("Số sách mất: " + soSachMat + " cuốn");
console.log("Số sách hết hàng: " + soSachHetHang + " cuốn");
console.log("Số sách tồn kho nhiều: " + soSachTonNhieu + " cuốn");
console.log("Số sách tồn kho bình thường: " + soSachTonBinhThuong + " cuốn");

alert(
  "Kết thúc phiên kiểm kê!\n" +
  "Tổng số sách: " + tongSoSach +
  "\nSách mất: " + soSachMat +
  "\nSách hết hàng: " + soSachHetHang
);
