let num1: number = 20;
let num2: number = 4;
let num3: number;

let num4: string = "10";
let num5: boolean = true;

num3 = num1 + num2;
console.log("Cộng:", num1, "+", num2, "=", num3); // 20 + 4 = 24

num3 = num1 - num2;
console.log("Trừ:", num1, "-", num2, "=", num3); // 20 - 4 = 16

num3 = num1 * num2;
console.log("Nhân:", num1, "*", num2, "=", num3); //20 * 4 = 80

num3 = num1 / num2;
console.log("Chia:", num1, "/", num2, "=", num3); // 20 / 4 = 5

//  string & boolean
const mixedResult = num4 + num5;
console.log('Kết quả num4 + num5:', num4, "+", num5, "=", mixedResult); 
// Với num4 = "10", num5 = true => in: Kết quả num4 + num5: 10 + true = 10true
// tu dong ep kieu ve chuoi

// Nếu bạn muốn cộng theo nghĩa số (convert) — ví dụ: "10" + true => 10 + 1 = 11
const numericSum = Number(num4) + Number(num5); // Number(true) === 1
console.log('Nếu ép kiểu về số:', Number(num4), "+", Number(num5), "=", numericSum); 
// Kết quả: Nếu ép kiểu về số: 10 + 1 = 11
// TypeScript kiểm tra kiểu tĩnh khi biên dịch, nhưng biểu thức string + boolean vẫn hợp lệ
//  — kết quả được thực hiện ở runtime theo quy tắc coercion của JavaScript (chuỗi thắng,
//  chuyển các operand khác thành chuỗi khi có một chuỗi tham gia phép +).