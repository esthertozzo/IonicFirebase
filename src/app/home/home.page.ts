import { Component } from '@angular/core';

import { Data, Item } from '../services/data';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  items: Item[] = [];

  constructor(
    private data: Data,
    private router: Router,
    private alertController: AlertController
  ) {}

  ngOnInit(){
    this.data.getItems().subscribe(res => {
      this.items = res;
    });
  }

  addItem(){
    this.router.navigateByUrl('/item-detail');
  }

  editItem(item: Item){
    this.router.navigateByUrl(`item-detail/${item.id}`);
  }

  async deleteItem(id: string){
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Tem certeza que deseja excluir este item?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'secondary',
        },
        {
          text: 'Excluir',
          handler: () => {
            this.data.deleteItem(id);
          },
        },
      ],
    });
    await alert.present();
  }

}
