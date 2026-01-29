let tenSach = prompt("Nhập tên cuốn sách:");

let tenGoc = tenSach;
let tenThuong = tenSach.toLowerCase();
let tenHoa = tenSach.toUpperCase();

document.write("Tên gốc: " + tenGoc + "<br>");
document.write("Tên viết thường: " + tenThuong + "<br>");
document.write("Tên viết hoa: " + tenHoa);
