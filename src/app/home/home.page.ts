import { Component } from '@angular/core';

import { Data, Pet, Cuidador } from '../services/data.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  pets: Pet[] = [];
  cuidadores: Cuidador[] = [];

  constructor(
    private data: Data,
    private router: Router,
    private alertController: AlertController
  ) {}

  ngOnInit(){
    this.data.getPets().subscribe(res => {
      this.pets = res;
    });
    this.data.getCuidadores().subscribe(res => {
      this.cuidadores = res;
    });
  }

  addPet(){
    this.router.navigateByUrl('/page-detail');
  }
  addCuidador(){
    this.router.navigateByUrl('/cuidador-detail');
  }

  editPet(pet: Pet){
    this.router.navigateByUrl(`/page-detail/${pet.id}`);
  }

  editCuidador(cuidador: Cuidador){
    this.router.navigateByUrl(`/cuidador-detail/${cuidador.id}`);
  }

  async deletePet(id: string){
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Tem certeza que deseja excluir este pet?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'tertiary',
        },
        {
          text: 'Excluir',
          handler: () => {
            this.data.deletePet(id);
          },
        },
      ],
    });
    await alert.present();
  }

  async deleteCuidador(id: string){
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Tem certeza que deseja excluir este cuidador?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'tertiary',
        },
        {
          text: 'Excluir',
          handler: () => {
            this.data.deleteCuidador(id);
          },
        },
      ],
    });
    await alert.present();
  }

}
