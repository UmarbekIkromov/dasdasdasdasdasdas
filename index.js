const usersList = {};
for (let i = 1; i <= 10; i++) {
    let name = prompt(`${i}-Foydalanuvchi Ismini kiriting:`);
    let age = prompt(`${i}-Foydalanuvchi Yoshini kiriting:`);
    let singleUser = {
        id: i,
        name: name,
        age: age
    };
    usersList[`User ${i}`] = singleUser;
    console.log(`ID ${i}`);
    console.log(`Ismi ${name}`);
    console.log(`Yoshi ${age}`);
}
console.log(usersList);