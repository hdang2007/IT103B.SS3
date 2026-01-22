// Hỏi số lượt trả sách
let soLuotTra = Number(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let soLuotTraMuon = 0;

for (let i = 1; i <= soLuotTra; i++) {
  alert("Nhập thông tin lượt trả sách thứ " + i);

  let tenNguoiTra = prompt("Nhập tên người trả:");
  let tenSach = prompt("Nhập tên sách:");

  let soNgayMuon;

  // Kiểm tra số ngày mượn hợp lệ
  while (true) {
    soNgayMuon = Number(prompt("Nhập số ngày đã mượn (≥ 1):"));

    if (Number.isInteger(soNgayMuon) && soNgayMuon >= 1) {
      break;
    } else {
      alert("Số ngày không hợp lệ! Vui lòng nhập lại.");
    }
  }

  // Kiểm tra tình trạng trả sách
  if (soNgayMuon <= 14) {
    console.log(
      tenNguoiTra + " - " + tenSach + ": Trả đúng hạn"
    );
  } else if (soNgayMuon <= 21) {
    console.log(
      tenNguoiTra + " - " + tenSach + ": Trả muộn nhẹ - Phạt nhắc nhở"
    );
    soLuotTraMuon++;
  } else {
    console.log(
      tenNguoiTra + " - " + tenSach + ": Quá hạn nghiêm trọng - Cần ghi biên bản phạt"
    );
    soLuotTraMuon++;
  }
}

// In thống kê
console.log("===== THỐNG KÊ CUỐI NGÀY =====");
console.log("Tổng số lượt trả sách: " + soLuotTra);
console.log("Số lượt trả muộn (≥ 15 ngày): " + soLuotTraMuon);
alert("Đã kiểm tra xong! Xem kết quả trong Console.");


