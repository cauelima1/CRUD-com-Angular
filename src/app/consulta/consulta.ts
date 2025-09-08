import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatHeaderCell } from '@angular/material/table';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-consulta',
  imports: [MatInputModule, 
    MatCardModule, 
    MatIconModule, 
    MatTableModule, 
    FlexLayoutModule, 
    FormsModule, 
    MatButtonModule, 
    CommonModule, 
    MatHeaderCell, 
    ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta implements OnInit {

  nomeBusca: string = '';
  listaClientes : Cliente[] = [];
  colunasTable: string[]=['id', 'nome', 'cpf', 'dataNascimento', 'email', 'telefone','uf', 'municipio','acoes'];
  snack: MatSnackBar = inject(MatSnackBar);

  constructor(
    private router: Router,
    private service: ClienteService,
    )  {}

  ngOnInit(){
    this.listaClientes = this.service.pesquisarClientes('');
  }

  pesquisar(){
    this.listaClientes = this.service.pesquisarClientes(this.nomeBusca);
  }

  prepararEdicao(id: string){
    this.router.navigate(['/cadastro'], { queryParams: {"id": id} } );
  }

  preparaDeletar(cliente: Cliente){
    cliente.deletando = true;

  }

  deletar(cliente: Cliente){
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarClientes('');
    this.snack.open('Cliente deletado com sucesso!', 'OK', { duration: 3000 });
  }

}
