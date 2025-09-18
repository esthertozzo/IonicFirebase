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
    })
  }

}
