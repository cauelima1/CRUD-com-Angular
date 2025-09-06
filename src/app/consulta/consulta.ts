import { Component, OnInit } from '@angular/core';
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


@Component({
  selector: 'app-consulta',
  imports: [MatInputModule, MatCardModule, MatIconModule, MatTableModule, FlexLayoutModule, FormsModule, MatButtonModule, CommonModule, MatHeaderCell],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta implements OnInit {

  listaClientes : Cliente[] = [];
  colunasTable: string[]=['id', 'nome', 'cpf', 'dataNascimento', 'email', 'telefone'];

  constructor(private service: ClienteService)  {}

  ngOnInit(){
    this.listaClientes = this.service.pesquisarClientes('');
  }

}
