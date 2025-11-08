type CreateGetters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]; 
};

type UserProps = { id: number; name: string; };
type UserGetters = CreateGetters<UserProps>;

const userGetters: UserGetters = {
  getId: () => 1,
  getName: () => "Ali"
};

// @ts-expect-error
const errorGetter: UserGetters = { 
  getId: () => 1,
  getName: () => 123
};

console.log("Getter Metodu Başarılı:", userGetters.getName());