import { type } from "os"

export interface product{
    name: string,
    price : number,
    priceBefore: number,
    description : string,
    image : any,
    id:string,
    date : Date,
    offer :boolean;
    sizes : any,
    colors : boolean,
    object3d? : string,
    material3d? : string
}

export interface client {
    uid:string,
    name: string,
    photo : string,
    phone : number,
    ubication : any,
    ubicationDescription?:string,
    email : string,
    password : string
}

export interface pedido {
    id : string,
    cliente : any,
    productos : productPedido[],
    precioTotal : number,
    estado : string,
    fecha : string,
    valoracion : string
}

export interface productPedido {
    producto: product,
    cantidad :any

}

export interface comentario {
    autor : string,
    fecha : any,
    comentario : string,
    id : string
}

export type estadoPedido = "enviado" | 'Visto' | 'En Camino'| 'entregado';