
  // ====== Biến thống kê ======
  let total = 0;
  let complaintSerious = 0; // mức 3
  let complaintMedium = 0;  // mức 2
  let complaintLight = 0;   // mức 1
  let suggestions = 0;
  let positiveFeedback = 0;

  // ====== Chương trình chạy liên tục ======
  while (true) {
    let answer = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");

    if (!answer) continue;
    answer = answer.trim().toLowerCase();

    if (answer === "không") {
      break; // kết thúc ca
    }

    if (answer !== "có") {
      alert("Vui lòng nhập 'có' hoặc 'không'");
      continue;
    }

    // ====== Nhập thông tin ======
    let readerName;
    do {
      readerName = prompt("Nhập tên bạn đọc (không được để trống):");
    } while (!readerName || readerName.trim() === "");

    let readerCard = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

    let type = Number(
      prompt(
        "Loại phản hồi:\n" +
        "1 - Phàn nàn / Khiếu nại\n" +
        "2 - Đề xuất cải thiện\n" +
        "3 - Phản hồi tích cực / Khen ngợi"
      )
    );

    let severity = null;
    if (type === 1) {
      severity = Number(
        prompt(
          "Mức độ nghiêm trọng:\n" +
          "1 - Nhẹ\n" +
          "2 - Trung bình\n" +
          "3 - Nghiêm trọng"
        )
      );
    }

    let content = prompt("Nội dung ngắn gọn (chỉ để tham khảo):");

    total++;

    // ====== Phân loại & xử lý ======
    if (type === 1 && severity === 3) {
      complaintSerious++;
      console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");

    } else if (type === 1 && severity === 2) {
      complaintMedium++;
      console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");

    } else if (type === 1 && severity === 1) {
      complaintLight++;
      console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");

    } else if (type === 2) {
      suggestions++;
      console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");

    } else if (type === 3) {
      positiveFeedback++;
      console.log("→ Cảm ơn bạn đã phản hồi tích cực!");

    } else {
      console.log("→ Dữ liệu không hợp lệ, vui lòng kiểm tra lại");
    }
  }

  // ====== Báo cáo cuối ca ======
  console.log("========== BÁO CÁO CUỐI CA ==========");
  console.log("Tổng số phản hồi/khiếu nại đã xử lý: " + total);
  console.log("Số khiếu nại nghiêm trọng (mức 3): " + complaintSerious);
  console.log("Số khiếu nại trung bình (mức 2): " + complaintMedium);
  console.log("Số khiếu nại nhẹ (mức 1): " + complaintLight);
  console.log("Số đề xuất cải thiện: " + suggestions);
  console.log("Số phản hồi tích cực: " + positiveFeedback);

