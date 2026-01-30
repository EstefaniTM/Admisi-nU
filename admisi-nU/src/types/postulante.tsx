export type postulante = {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    imagen: string

  };
  
  export type PaginatedResponse<T> = {
    results: T[]
    count:number
    next?:string
    previus:undefined
  };