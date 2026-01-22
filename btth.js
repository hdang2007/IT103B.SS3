const mkdung = "admin123";
let solansai = 0;
let dangnhapthanhcong = false;

while (solansai < 3) {
  let nhapmatkhau = prompt("Nhập mật khẩu:");

  if (nhapmatkhau === mkdung) {
    alert("Đăng nhập thành công");
    dangnhapthanhcong = true;
    break;
  } else {
    solansai++;
    alert("Sai mật khẩu! Bạn còn " + (3 - solansai) + " lần.");
  }
}

if (!dangnhapthanhcong) {
  alert("Hệ thống bị khóa");
}

 while (true) {
    let luaChon = prompt(
      "===== MENU THƯ VIỆN =====\n" +
      "1. Nhập lô sách mới\n" +
      "2. Vẽ sơ đồ kệ sách\n" +
      "3. Thoát\n" +
      "Chọn (1-3):"
    );

    // ===== CHỨC NĂNG 1 =====
    if (luaChon === "1") {
      let soSach = Number(prompt("Nhập số cuốn sách:"));
      let tongTien = 0;

      for (let i = 1; i <= soSach; i++) {
        let gia = Number(prompt("Nhập giá cuốn sách thứ " + i));

        if (gia <= 0) {
          alert("Giá không hợp lệ, bỏ qua!");
          continue;
        }

        tongTien += gia;
      }

      alert("Tổng giá trị nhập kho: " + tongTien);
    }

    // ===== CHỨC NĂNG 2 =====
    else if (luaChon === "2") {
      console.clear();
      console.log("===== SƠ ĐỒ KỆ SÁCH =====");

      for (let khu = 1; khu <= 3; khu++) {
        for (let ke = 1; ke <= 5; ke++) {

          if (khu === 2 && ke === 3) {
            console.log("Khu vực " + khu + " - Kệ " + ke + " (Đang sửa chữa)");
            continue;
          }

          console.log("Khu vực " + khu + " - Kệ " + ke);
        }
      }

      alert("Đã in sơ đồ (xem Console)");
    }

    // ===== THOÁT =====
    else if (luaChon === "3") {
      alert("Hẹn gặp lại!");
      break;
    }

    else {
      alert("Lựa chọn không hợp lệ!");
    }
  }

