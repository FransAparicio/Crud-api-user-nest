import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Usuario } from "./entities/usuario.entity.js";
import { Repository } from "typeorm";

@Injectable()
export class UsuarioService {

    constructor(
        @InjectRepository(Usuario) 
        private usuarioRepository: Repository<Usuario> // aqui hace referencia a la entidad Usuario, para poder hacer las operaciones de la base de datos 
    ){

    }

   async listar(){
        const ListaUsuarios = this.usuarioRepository.find();
        return ListaUsuarios;
    }

    async guardar(datos: any){
        const nuevoUsuario = this.usuarioRepository.create(datos);
        
        return await this.usuarioRepository.save(nuevoUsuario);
    }

    async mostrar(id: number){
        return await this.usuarioRepository.findOne({ where: { id } });
    }  

    async modificar(id: number, datos: any){
        return this.usuarioRepository.update(id, datos);
    }   

    async eliminar(id: number){
        return this.usuarioRepository.delete(id);
    }

}