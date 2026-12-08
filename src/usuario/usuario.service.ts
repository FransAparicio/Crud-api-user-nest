import { Injectable } from "@nestjs/common";

@Injectable()
export class UsuarioService {

    listar(){
        return "Listando usuarios";
    }

    guardar(){
        return "Guardando usuario";
    }

    mostrar(){
        return "Mostrando usuario";
    }  

    modificar(){
        return "Modificando usuario";
    }   

    eliminar(){
        return "Eliminando usuario";
    }

}