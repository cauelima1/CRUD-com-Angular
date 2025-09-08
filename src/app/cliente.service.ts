import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';
import { CommonModule } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  
  static REPO_CLIENTES = "_CLIENTES";

  constructor(){}

  salvar(cliente: Cliente) {
    const storage = this.obterStorage();
    storage.push(cliente);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));
  }

  private obterStorage() : Cliente[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    
    if (repositorioClientes){
      const clientes: Cliente[] = JSON.parse(repositorioClientes);
      return clientes;    
    }

    const clientes:Cliente [] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
    return clientes;
  }


    pesquisarClientes(nome: string) : Cliente[] {
      const clientes = this.obterStorage();

      if(!nome){
        return clientes;
      } else {
        return clientes.filter(c=> c.nome?.indexOf(nome) !== -1);
      }
  }

  buscarClientePorId(id: string) : Cliente | undefined { 
    const clientes = this.obterStorage();
    return clientes.find(c => c.id === id);
  }

  atualizar(cliente: Cliente) {
    const clientes = this.obterStorage();
    clientes.forEach(c => {
      if(c.id === cliente.id){
        Object.assign(c, cliente);
      }
    })
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
  }

  deletar(cliente: Cliente) {
    const storage = this.obterStorage();
    const novaLista = storage.filter(c => c.id !== cliente.id);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(novaLista));
  }
}