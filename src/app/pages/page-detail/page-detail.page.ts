import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { Data, Item } from './../../services/data';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-page-detail',
  templateUrl: './page-detail.page.html',
  styleUrls: ['./page-detail.page.scss'],
})
export class PageDetailPage implements OnInit {

  item: Item = {
    name: '',
    description: ''
  };

  itemId: string |  null = null;

  isNewItem = true;

  constructor(private route: ActivatedRoute, private data: Data, private router: Router, private LoadingController: LoadingController, private toastController: ToastController) { }

  ngOnInit() {
    this.itemId = this.route.snapshot.paramMap.get('id');

    if(this.itemId){
      this.isNewItem = false;

      this.loadItem();
    }
  }

  async loadItem(){
    const loading = await this.LoadingController.create({
      message: 'Carregando item...'
    });

    await loading.present();
    this.data.getItem(this.itemId!).subscribe(res => {
      loading.dismiss();

      if(res){
        this.item = res;
      } else{
        this.presentToast('Item não encontrado!', 'danger');

        this.router.navigate('/home');
      }
    }, err => {
      loading.dismiss();
      this.presentToast('Erro ao carregar item.', 'danger');

      this.router.navigateByUrl('/home');
    });
  }

  async saveItem(){
    const loading= await this.LoadingController.create({
      message: 'Salvando item...'
    });

    await loading.present();

    if(this.isNewItem){
      this.data.addItem(this.item).then(() => {
        loading.dismiss();

        this.presentToast('Item adicionado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao adicionar item.', 'danger');
      });
    }else{
      this.data.updateItem(this.item).then(() => {
        loading.dismiss();

        this.presentToast('Item atualizado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao atualizar item.', 'danger');
      })
    }

  }


  async presentToast(message: string, color: string = 'primary'){

  }
}
