let soluotmuon = Number (prompt("Nhập số lượt mượn"))
let tongsoluotmuon = 0;

for(let i = 1;i <= soluotmuon;i++){
    console.log('--- lượt mượn thứ ${i} ----')

let tennguoimuon = prompt("Nhập tên người mượn")
let tensach = prompt("Nhập tên sách")
let songaymuon = Number (prompt("Nhập số ngày mượn ( 1-30 )"))

if(songaymuon > 14){
    console.log("Thời gian mượn vượt quy định (tối đa chỉ được 14 ngày)")
}else if(songaymuon <= 14){
    console.log("Mượn thành công")
}
tongsoluotmuon++
}

console.log("---Thống kê ngày mượn---")
console.log("Tổng số lượt mượn:" + tongsoluotmuon)