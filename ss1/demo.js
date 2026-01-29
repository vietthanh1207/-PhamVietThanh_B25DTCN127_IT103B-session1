// Cách khai báo biến: var(trước năm 2015 đến nay), let, const(từ năm 2015 trở đi)
// Các kiểu đặt tên biến: case (userName), snake_case (user_name), pascal-case (UserName)
// 1. Từ khoá var
var userName = "Nguyen Van A";
console.log("Giá trị của userName: ", userName);

// 1.1. Tiêu chí khai báo lại (có)
var userName = "Tran Thi B";
console.log("Giá trị của userName sau khi khai báo lại: ", userName);

// 1.2. Tiêu chí gán lại giá trị (có)
userName = "Le Van C";
console.log("Giá trị của userName sau khi gán lại giá trị: ", userName);

// 1.3. Phạm vi của biến (global- toàn cục)

// 1.5. Cơ chế hoisting - Có thể sử dụng biến trước khi khai báo
age = 10 
console.log("age: ", age);
var age = 25;

// 2. Từ khoá let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của address: ", address);

// 2.1. Tiêu chí khai báo lại (không)
// let address = "Cầu Giấy, Hà Nội";

// 2.2. Tiêu chí gán lại giá trị (có)
address = "Hoàn Kiếm, Hà Nội";
console.log("Giá trị của address sau khi gán lại giá trị: ", address);

// 2.3. Phạm vi của biến (block scope - phạm vi khối)

// 2.4. Cơ chế hoisting (có - tuy nhiên biến được lưu trữ trong vùng "temporal dead zone")
// console.log("email: ", email); 
// let email = "ngoclee280907@gmail.com";

// 3. Từ khoá const
const gender = "Nam";

// 3.1. Tiêu chí khai báo lại (không)
// const gender = "Nữ";

// 3.2. Tiêu chí gán lại giá trị (không)

// 3.3. Phạm vi của biến (block scope - phạm vi khối)

// 3.4. Cơ chế hoisting (có - tuy nhiên biến được lưu trữ trong vùng "temporal dead zone")

// Các kiểu dữ liệu cơ bản trong JS
// 1. Kiểu số (Number)
let firstNumber = 10;
let secondNumber = 20;
console.log(firstNumber + " + " + secondNumber + " = ", firstNumber + secondNumber);
console.log(firstNumber + " - " + secondNumber + " = ", firstNumber - secondNumber);
console.log(firstNumber + " / " + secondNumber + " = ", firstNumber / secondNumber);
console.log(firstNumber + " % " + secondNumber + " = ", firstNumber % secondNumber);
// 2. Kiểu string (chuỗi)
let positionName="Giám đốc";
let departmentName="Phòng marketing";
// Output: Vị trí: Giám đốc - Phòng ban: Phòng marketing
console.log("Vị trí: " + positionName + " - Phòng ban: " + departmentName);

// Lấy ra chiều dài của 1 chuỗi
console.log("Chiều dài của Phòng marketing: ", departmentName.length);
// Template string: Kí hiệu ``
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${departmentName.toUpperCase()}`);

// 3. Kiểu boolean (true/false)

// 4. Kiểu null (được sử dung khi 1 biến được khai báo nhưng chưa xác định được giá trị của nó, nên gắn null)
// 5. Kiểu undefined (được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Giá trị của email: ", email);
// 6. Kiểu NaN(Not a Number) 
console.log("Result: ", 10/ "abc" );
// Nhập dữ liệu (Lấy dữ liệu từ người dùng) 
// let phoneNumber= prompt("Vui lòng nhập số điện thoại: ");

console.log("phoneNumber: ", typeof phoneNumber);

// Xuất dữ liệu theo dạng hộp thoại
// alert("Xin cháo các bạn");

// Lấy xác nhận từ người dùng
let isConfirm= confirm("Bạn có chắc chắn muốn đăng xuất không?");
console.log("isConfirm: ", isConfirm);

// Chuyển đổi dữ liệu tường minh
// Chuyển đổi từ số sang chuỗi
let thirdNumber= 20;
// consele.log("Kiểu dữ liệu: ", String(thirdNumber));
console.log("Kiểu dữ liệu: ", thirdNumber.toString);
// Chuyển đổi từ chuỗi sang số
let numberString= "1234";
// console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
//console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +numberString);

// Chuyển đổi từ 1 giá trị cụ thể sang kiểu boolean
console.log("Kết quả chuyển đổi: ", Boolean(1)); //` true
console.log("Kết quả chuyển đổi: ", Boolean(0)); // false
console.log("Kết quả chuyển đổi: ", Boolean("")); // false
console.log("Kết quả chuyển đổi: ", Boolean(undefined)); // false
console.log("Kết quả chuyển đổi: ", Boolean(null)); // false
console.log("Kết quả chuyển đổi: ", Boolean("NaN")); // false
console.log("Kết quả chuyển đổi: ", Boolean("false")); // false

// Đối tượng Math 
console.log("PI: ", Math.PI);
console.log("Số random: ", Math.random()); // 0 -> 1
console.log("Làm tròn trên số: ", Math.ceil(2.1)); // 3
console.log("Làm tròn dưới số: ", Math.floor(2.9)); // 2
console.log("Làm tròn khi thập phân >= 5: ", Math.round(2.5)); // 3 