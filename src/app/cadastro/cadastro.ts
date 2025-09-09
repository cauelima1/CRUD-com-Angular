import { Component, OnInit, inject } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatCardModule } from '@angular/material/card'
import {FormsModule} from '@angular/forms'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule} from '@angular/material/input'
import { MatIconModule} from'@angular/material/icon'
import { MatButtonModule} from'@angular/material/button'
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from'ngx-mask';
import { Estado, Municipio } from '../brasilapi.models';
import { BrasilapiService } from '../brasilapi-service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cadastro',
  imports: [ 
    FlexLayoutModule, 
    MatCardModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatIconModule,
    MatButtonModule, 
    CommonModule,
    NgxMaskDirective, 
    MatSelectModule,
    ], 
  providers: [provideNgxMask()],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})


export class Cadastro implements OnInit {
  cliente = Cliente.newCliente();
  atualizando: boolean = false;
  snack: MatSnackBar = inject(MatSnackBar);
  estados: Estado[] = [];
  municipios: Municipio[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clienteService: ClienteService,
    private brasilapiService: BrasilapiService){
  }

  carregarUFs(){
    // observable   subscribe
    this.brasilapiService.listarUFs().subscribe( {
      next: (listaEstados) => this.estados = listaEstados.sort( (a,b) => a.nome.localeCompare(b.nome) ),
      error: erro=> console.log("ocorreu um erro ," , erro)
    });
    }

    carregarMunicipios(event: MatSelectChange){
      const ufSelecionada = event.value;
      this.brasilapiService.listarMunicipios(ufSelecionada).subscribe({
        next: (listaMunicipios) => this.municipios = listaMunicipios.sort( (a,b) => a.nome.localeCompare(b.nome) ),
        error: erro=> console.log("ocorreu um erro ," , erro)
      });
    }


  salvar(){
     if(!this.atualizando){
      this.clienteService.salvar(this.cliente);
      this.cliente = Cliente.newCliente();
      this.mostrarMensagem('Cliente salvo com sucesso!');
    } else {
      this.clienteService.atualizar(this.cliente);
      this.router.navigate(['/consulta']);
      this.mostrarMensagem('Cliente atualizado com sucesso!');
    }
  }

  ngOnInit(): void {
      this.route.queryParamMap.subscribe( (query: any) => {
        const params = query['params'];
        const id = params['id'];
        if(id){
          let clienteEncontrado = this.clienteService.buscarClientePorId(id);
            if(clienteEncontrado){  
              this.atualizando = true;
              this.cliente = clienteEncontrado;
              if(this.cliente.uf){
                this.carregarMunicipios({value: this.cliente.uf} as MatSelectChange);
              }
        }
      }})
        this.carregarUFs();
  }

  mostrarMensagem(mensagem: string) {
    this.snack.open(mensagem, 'OK',{ duration: 3000});
  } 

  limpar(){
    this.cliente = Cliente.newCliente();
    this.atualizando = false;
    this.municipios = []; 
    this.snack.open('Formulário limpo com sucesso!', 'OK', { duration: 3000 });
  }

}
