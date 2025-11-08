type User = { id: number; name: string; email: string };
const users: User[] = [
  { id: 10, name: "Canan", email: "canan@mail.com" },
  { id: 20, name: "Murat", email: "murat@mail.com" },
];
function search(id: number): User | undefined;
function search(name: string): User[];

function search(param: number | string): User | User[] | undefined {
  if (typeof param === "number") {
    return users.find(u => u.id === param);
  } else {
    return users.filter(u => u.name === param);
  }
}
console.log("ID ile Arama:", search(20));
console.log("İsimle Arama:", search("Canan"));