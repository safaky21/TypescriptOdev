type FilterUnion<T, U> = T extends U ? never : T;

type AllStatus = 'pending' | 'active' | 'inactive' | 'deleted';
type ActiveStatus = 'active' | 'pending';

type InactiveStatus = FilterUnion<AllStatus, ActiveStatus>;

let status1: InactiveStatus = 'inactive';
let status2: InactiveStatus = 'deleted';

// @ts-expect-error
let errorStatus: InactiveStatus = 'pending';

console.log("Union Filtreleme Başarılı:", status1, status2);