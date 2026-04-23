let str = "Học lập trình JavaScript";
let concatenated = str + " rất thú vị!"; 
let subStr = str.substring(0, 13);         
let strLength = str.length;               
console.log("1. Chuỗi ban đầu:", str);
console.log("- Sau khi nối:", concatenated);
console.log("- Sau khi cắt:", subStr);
console.log("- Độ dài chuỗi:", strLength);
let userText = prompt("Mời bạn nhập một câu bất kỳ:");
if (userText) {
    console.log("2. Chuỗi bạn vừa nhập (In hoa):", userText.toUpperCase());
}
let userName = "Giang"; 
let userAge = 14;
console.log(`3. Thông báo: "Tên bạn là ${userName} và bạn ${userAge} tuổi."`);
let userSentence = prompt("Nhập một câu để đếm ký tự:");
if (userSentence) {
    let count = userSentence.length;
    console.log(`4. Câu bạn nhập là: "${userSentence}"`);
    console.log(`- Độ dài (số ký tự) của câu đó là: ${count}`);
}