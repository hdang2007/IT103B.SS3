let soLanThanhCong = 0;
let soLanThatBai = 0;

while (true) {
  let tiepTuc = prompt("Có yêu cầu gia hạn mới không? (có/không)");

  if (tiepTuc === null) break;

  tiepTuc = tiepTuc.trim().toLowerCase();

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  // ===== NHẬP THÔNG TIN =====
  let tenBanDoc = prompt("Nhập tên bạn đọc:");
  let tenSach = prompt("Nhập tên sách:");

  let soNgayDaMuon;
  let soNgayGiaHan;

  // Kiểm tra số ngày đã mượn
  while (true) {
    soNgayDaMuon = Number(prompt("Nhập số ngày đã mượn (≥ 1):"));
    if (Number.isInteger(soNgayDaMuon) && soNgayDaMuon >= 1) {
      break;
    }
    alert("Số ngày đã mượn không hợp lệ, vui lòng nhập lại!");
  }

  // Kiểm tra số ngày muốn gia hạn
  while (true) {
    soNgayGiaHan = Number(prompt("Nhập số ngày muốn gia hạn thêm (≥ 1):"));
    if (Number.isInteger(soNgayGiaHan) && soNgayGiaHan >= 1) {
      break;
    }
    alert("Số ngày gia hạn không hợp lệ, vui lòng nhập lại!");
  }

  let tongNgay = soNgayDaMuon + soNgayGiaHan;

  // ===== XỬ LÝ NGHIỆP VỤ (THEO THỨ TỰ ƯU TIÊN) =====
  if (tongNgay > 60) {
    alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    soLanThatBai++;
  }
  else if (soNgayDaMuon > 45) {
    alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    soLanThatBai++;
  }
  else if (tongNgay <= 30) {
    alert("Gia hạn thành công");
    soLanThanhCong++;
  }
  else {
    alert("Không được gia hạn theo quy định hiện hành");
    soLanThatBai++;
  }

  console.log(
    tenBanDoc +
      " - " +
      tenSach +
      " | Đã mượn: " +
      soNgayDaMuon +
      " ngày | Gia hạn: " +
      soNgayGiaHan +
      " ngày"
  );
}

// ===== THỐNG KÊ CUỐI CA =====
console.log("===== THỐNG KÊ CA LÀM VIỆC =====");
console.log("Số lần gia hạn thành công: " + soLanThanhCong);
console.log("Số lần gia hạn không thành công: " + soLanThatBai);

alert(
  "Kết thúc ca làm việc!\n" +
    "Gia hạn thành công: " +
    soLanThanhCong +
    "\nGia hạn không thành công: " +
    soLanThatBai
);
