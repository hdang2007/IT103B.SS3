// ===== BIẾN THỐNG KÊ =====
let tongYeuCau = 0;
let soDatThanhCong = 0;
let soBiTuChoi = 0;
let soChoXetDuyet = 0;

// ===== VÒNG LẶP CA LÀM VIỆC =====
while (true) {
  let tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

  if (tiepTuc === null) break;

  tiepTuc = tiepTuc.trim().toLowerCase();

  if (tiepTuc === "không") {
    break;
  }

  if (tiepTuc !== "có") {
    alert("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  // ===== NHẬP THÔNG TIN YÊU CẦU =====
  let tenBanDoc = prompt("Nhập tên bạn đọc:");
  let maSach = prompt("Nhập mã sách muốn đặt trước:");
  let tenSach = prompt("Nhập tên sách (tham khảo):");

  let soNgayCho;
  while (true) {
    soNgayCho = Number(prompt("Nhập số ngày dự kiến chờ (≥ 1):"));
    if (Number.isInteger(soNgayCho) && soNgayCho >= 1) break;
    alert("Số ngày chờ không hợp lệ!");
  }

  let uuTien;
  while (true) {
    uuTien = Number(
      prompt(
        "Nhập mức ưu tiên:\n" +
        "1 - Sinh viên bình thường\n" +
        "2 - Giảng viên / Nghiên cứu sinh\n" +
        "3 - Nhân viên thư viện / Đặc cách"
      )
    );
    if (uuTien === 1 || uuTien === 2 || uuTien === 3) break;
    alert("Mức ưu tiên không hợp lệ!");
  }

  tongYeuCau++;

  // ===== XỬ LÝ NGHIỆP VỤ (THEO THỨ TỰ ƯU TIÊN) =====
  if (soNgayCho > 45) {
    console.log(
      maSach + " - " + tenSach +
      ": Từ chối: Thời gian chờ quá lâu (>45 ngày)"
    );
    soBiTuChoi++;
  }
  else if (uuTien === 3) {
    console.log(
      maSach + " - " + tenSach +
      ": Đặt trước thành công - Ưu tiên đặc cách cao nhất"
    );
    soDatThanhCong++;
  }
  else if (uuTien === 2 && soNgayCho <= 30) {
    console.log(
      maSach + " - " + tenSach +
      ": Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu"
    );
    soDatThanhCong++;
  }
  else if (uuTien === 1 && soNgayCho <= 21) {
    console.log(
      maSach + " - " + tenSach +
      ": Đặt trước thành công"
    );
    soDatThanhCong++;
  }
  else {
    console.log(
      maSach + " - " + tenSach +
      ": Đặt trước tạm thời - Chờ xét duyệt thêm"
    );
    soChoXetDuyet++;
  }
}

// ===== BÁO CÁO CUỐI CA =====
console.log("===== BÁO CÁO CUỐI CA LÀM VIỆC =====");
console.log("Tổng số yêu cầu đã xử lý: " + tongYeuCau);
console.log("Số yêu cầu đặt trước thành công: " + soDatThanhCong);
console.log("Số yêu cầu bị từ chối: " + soBiTuChoi);
console.log("Số yêu cầu chờ xét duyệt: " + soChoXetDuyet);

alert(
  "Kết thúc ca làm việc!\n" +
  "Tổng yêu cầu: " + tongYeuCau +
  "\nThành công: " + soDatThanhCong +
  "\nBị từ chối: " + soBiTuChoi +
  "\nChờ xét duyệt: " + soChoXetDuyet
);
