import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { Data, Pet } from '../../services/data.service';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-page-detail',
  templateUrl: './page-detail.page.html',
  styleUrls: ['./page-detail.page.scss'],
  standalone: false
})
export class PageDetailPage implements OnInit {

  pet: Pet = {
    name: '',
    especie: '',
    race: '',
  age: 0,
  obs: '',
  };

  petId: string |  null = null;

  isNewPet = true;

  constructor(private route: ActivatedRoute, private data: Data, private router: Router, private LoadingController: LoadingController, private toastController: ToastController) { }

  ngOnInit() {
    this.petId = this.route.snapshot.paramMap.get('id');

    if(this.petId){
      this.isNewPet = false;

      this.loadPet();
    }
  }

  async loadPet(){
    const loading = await this.LoadingController.create({
      message: 'Carregando item...'
    });

    await loading.present();
    this.data.getPet(this.petId!).subscribe(res => {
      loading.dismiss();

      if(res){
        this.pet = res;
      } else{
        this.presentToast('Pet não encontrado!', 'danger');

        this.router.navigateByUrl('/home');
      }
    }, err => {
      loading.dismiss();
      this.presentToast('Erro ao carregar pet.', 'danger');

      this.router.navigateByUrl('/home');
    });
  }

  async savePet(){
    const loading= await this.LoadingController.create({
      message: 'Salvando pet...'
    });

    await loading.present();

    if(this.isNewPet){
      this.data.addPet(this.pet).then(() => {
        loading.dismiss();

        this.presentToast('Pet adicionado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao adicionar pet.', 'danger');
      });
    }else{
      this.data.updatePet(this.pet).then(() => {
        loading.dismiss();

        this.presentToast('Pet atualizado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao atualizar pet.', 'danger');
      });
    }

  }


  async presentToast(message: string, color: string = 'primary'){
const toast = await this.toastController.create({
  message: message,
  duration: 2000,
  color: color
  });
toast.present();
  }
}
