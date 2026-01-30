import { http } from "./http";
import type { PaginatedResponse, postulante } from "../types/postulante";

export async function getpostulantes(params: {
  page: number;
  pageSize: number;
}):Promise<PaginatedResponse<postulante>> {
  const { page, pageSize,} = params;

  const res = await http.get("/", {
    params: {
      page,
      results: pageSize,
    },
  });

  const results: postulante[]=
  res.data.results.map((u: any)=> ({
    id: u.login.uuid,
    nombre: u.name.last,
    apellido: u.name.last,
    email: u.email,
    imagen: u.picture.medium}))

    return{
        results: results,
        count: results.length,
        next: undefined,
        previus: undefined
    }
}