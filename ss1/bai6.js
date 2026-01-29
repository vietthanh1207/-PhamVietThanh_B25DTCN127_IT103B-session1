let tenSach = prompt("Nhập tên sách:");
let soThuTu = prompt("Nhập số thứ tự của sách:");

let tenSachGoc = tenSach;
let tenSachChuanHoa = tenSach.trim().toUpperCase();

let maSach = "LIB- " + tenSachChuanHoa + " - " + soThuTu;

document.write("Tên sách gốc: " + tenSachGoc + "<br>");
document.write("Mã sách sau chuẩn hóa: " + maSach);
