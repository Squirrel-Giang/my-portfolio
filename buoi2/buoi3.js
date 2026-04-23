console.log("======== Buoi3========");

const a=6;
const b=8;

console.log("a+b=",a+b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
console.log("a%b=",a%b);

let c=10;
c +=5;
console.log("c += 5:",c);

const num1=10;
const num2=20;

console.log(num1 == num2);
console.log(num1 != num2);
console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 >= num2);
console.log(num1 <= num2);

const str ="10";
const num=10;

console.log(str == num);
console.log(str === num);

const quaninclass = true;
const gianginclass = false;
const isStart = quaninclass && gianginclass
console.log("isStart",isStart);

const ducinclass =false;
const isStart2 = quaninclass || ducinclass
console.log("isStart",isStart2);

const account ="admin";
if(account ==="admin") {
    console.log("Weicome admin");
}

const temp=30;
if(temp>25) {
    console.log("troi nong");
} else {
    console.log("troi mat");
}

const score=85;
if (score >=90) {
    console.log("Grade A");
}else if (score >=80) {
    console.log("Grade B");
} else if (score >=700) {
    console.log("Grade C");
} else {
    console.log("Grade F");
}

const num5 = 5;
if (num5 % 2===0) {
    console.log(num5,"la chan");
} else {
    console.log(num5,"la le");
}

for (let index = 1; index <=10; index++) {
    console.log("lan lap thu:", index);
}

let index=1;
while (index <= 50) {
    console.log("Lan lap while thu:",index);
    index++;
}

let i =1;
do {
    console.log(i);
    i++;
} while (i <= 3);