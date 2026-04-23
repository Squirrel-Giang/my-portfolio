let users = [
    { id: 1, name: "Nguyen Van S" },
    { id: 2, name: "Tran Thi L" },
    { id: 3, name: "Le Van M" }
];
console.log("Mảng ban đầu:", users);
users.push({ id: 4, name: "Pham Van Đ" });
console.log("Sau khi thêm user mới:", users);
let idToUpdate = 2;
let userToUpdate = users.find(user => user.id === idToUpdate);
if (userToUpdate) {
    userToUpdate.name = "Tran Thi Ngoc B";
}
console.log(`Sau khi cập nhật user có id ${idToUpdate}:`, users); 
let idToDelete = 1;
users = users.filter(user => user.id !== idToDelete);
console.log(`Sau khi xóa user có id ${idToDelete}:`, users);