let tenSach = prompt("Nhập tên sách:");
let namXuatBan = prompt("Nhập năm xuất bản:");
let namHienTai = 2026;

namXuatBan = Number(namXuatBan);
namHienTai = Number(namHienTai);

let tuoiSach = namHienTai - namXuatBan;

document.write("Sách: " + tenSach + "<br>");
document.write("Năm xuất bản: " + namXuatBan + "<br>");
document.write("Tuổi của sách: " + tuoiSach + " năm");
