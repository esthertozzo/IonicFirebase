import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { Data, Cuidador } from '../../services/data.service';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-cuidador-detail',
  templateUrl: './cuidador-detail.page.html',
  styleUrls: ['./cuidador-detail.page.scss'],
  standalone: false
})
export class CuidadorDetailPage implements OnInit {

  cuidador: Cuidador = {
     name: '',
  phone: '',
  experience: 0,
  especialty: ''
  };

  cuidadorId: string |  null = null;

  isNewCuidador = true;

  constructor(private route: ActivatedRoute, private data: Data, private router: Router, private LoadingController: LoadingController, private toastController: ToastController) { }

  ngOnInit() {
    this.cuidadorId = this.route.snapshot.paramMap.get('id');

    if(this.cuidadorId){
      this.isNewCuidador = false;

      this.loadCuidador();
    }
  }

  async loadCuidador(){
    const loading = await this.LoadingController.create({
      message: 'Carregando cuidador...'
    });

    await loading.present();
    this.data.getCuidador(this.cuidadorId!).subscribe(res => {
      loading.dismiss();

      if(res){
        this.cuidador = res;
      } else{
        this.presentToast('Cuidador não encontrado!', 'danger');

        this.router.navigateByUrl('/home');
      }
    }, err => {
      loading.dismiss();
      this.presentToast('Erro ao carregar cuidador.', 'danger');

      this.router.navigateByUrl('/home');
    });
  }

  async saveCuidador(){
    const loading= await this.LoadingController.create({
      message: 'Salvando cuidador...'
    });

    await loading.present();

    if(this.isNewCuidador){
      this.data.addCuidador(this.cuidador).then(() => {
        loading.dismiss();

        this.presentToast('Cuidador adicionado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao adicionar cuidador.', 'danger');
      });
    }else{
      this.data.updateCuidador(this.cuidador).then(() => {
        loading.dismiss();

        this.presentToast('Cuidador atualizado com sucesso!', 'success');

        this.router.navigateByUrl('/home');
      }, err => {
        loading.dismiss();

        this.presentToast('Erro ao atualizar cuidador.', 'danger');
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
