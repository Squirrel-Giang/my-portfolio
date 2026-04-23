// Mang du lieu
const JSA51 = ["Duc","Lam","Tung","Quan","Dinh Anh","Minh","Giang"];
console.log(JSA51[3]);

console.log("Before:",JSA51)

for (let index=0;index<JSA51.length;index++) {
    console.log("Ban "+index+":"+JSA51[index]);
}

JSA51.push("Thay Vu");
console.log("Push:",JSA51)

const quan = JSA51.indexOf("Quan");
console.log("Vi tri cua quan trong mang:",quan);

JSA51.splice(4,2);
console.log("Delete",JSA51);

const ThayVu ={
    fullname:"Tran Duc Vu",
    age:28,
    gender:"male",
    ishandsome:false,
};

console.log(ThayVu.fullname);
console.log(ThayVu.age);

for(let key in ThayVu) {
    console.log(key);
}

ThayVu.id="ABC123";
console.log("id:",ThayVu.id);

let hocSinh =[
    {ten:'An',tuoi:15,lop:'10A1'},
    {ten:'Binh',tuoi:16,lop:'11A2'},
    {ten:'Chau',tuoi:15,lop:'10A1'},
];

hocSinh.push('ten:Dung,tuoi:17,lop:11A3');
console.log(hocSinh);

hocSinh

for (let index=0;index<hocSinh.length;index++) {
    console.log("Ban "+index+":"+hocSinh[index]);
}

hocSinh.splice(2);
console.log("Delete",hocSinh);
