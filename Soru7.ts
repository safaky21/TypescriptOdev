type Client = { id: number; name: string; email: string }; 
const clients: Client[] = [ 
  { id: 1, name: "Sinan", email: "sinan@mail.com" },
  { id: 2, name: "Burcu", email: "burcu@mail.com" },
];
function updateUser(
  id: number,
  updates: Partial<Client> 
): Readonly<Client> | undefined { 
  const user = clients.find((u) => u.id === id); 
  if (!user) {
    return undefined;
  }
  
  const updated = { ...user, ...updates };
  return updated as Readonly<Client>;
}
console.log("Eski E-posta: ", clients[0].email);
const updatedUser = updateUser(1, { email: "sinan.yeni@mail.com" });
console.log("Yeni E-posta: ", updatedUser?.email);