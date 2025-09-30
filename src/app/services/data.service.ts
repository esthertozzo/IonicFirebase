import { Injectable } from '@angular/core';

// importações do SDK Modular do Firestore
import {
  Firestore, // o service principal do Firestore
  collection,// para obeter uma referência a uma coleção
  doc,// para obter uma referência a um documento
  collectionData,// para obter dados de uma coleção como Observable
  docData,// para obter dados de um documeno como Observable
  addDoc,// para obter dadosde um novo documento
  updateDoc,// para atualizar um documento
  deleteDoc,// para deletar um documento
  query,// para construir consultas (ex: ordenar)
  orderBy// para ordenar resultados
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

// interface para o item
export interface Pet{
  id?: string;
  name: string;
  especie: string;
  race: string;
  age: number;
  obs: string;
  createdAt?: number;
}

export interface Cuidador{
  id?: string;
  name: string;
  phone: string;
  experience: number;
  especialty: string;
  createdAt?: number;
}

@Injectable({
  providedIn: 'root'
})
export class Data {

  constructor(private firestore: Firestore){

  }

  //retorna todos os itens
  getPets(): Observable<Pet[]>{
    //cria uma referência para a coleção 'items'
    const petsColletionRef = collection(this.firestore, 'pets');

    //cria uma query para ordenar por 'createdAt' em ordem decrescente
    const q = query(petsColletionRef, orderBy('createdAt', 'desc'));

    //retorna os dados da coleção como um Observable, incluindo ID do documento
    return collectionData(q, {idField: 'id'}) as Observable<Pet[]>;
  }

  getPet(id: string): Observable<Pet | undefined>{
    // cria uma referência para o documento específico
    const petDocRef = doc(this.firestore, `pets/${id}`);

    //retorna os dados do documento como um Observable, incluindo o ID do documento
    return docData(petDocRef, {idField: 'id'}) as Observable<Pet | undefined>;
  }

  // adiciona um novo item
  addPet(pet: Pet){
    const petsCollectionRef = collection(this.firestore, 'pets');
    //adiciona um novo documento à coleção
    return addDoc(petsCollectionRef, { ...pet, createdAt: Date.now()})
  }


  // atualiza um item existente
  updatePet(pet: Pet){
    //cria uma referência para o documento específico
     const petDocRef = doc(this.firestore, `pets/${pet.id}`);

    //atualiza o documento
    return updateDoc(petDocRef, {name: pet.name, especie: pet.especie, race: pet.race, age: pet.age, obs: pet.obs});
  }

  //deleta um item pelo id
  deletePet(id: string){
    //cria uma referência para o documento específico
    const petDocRef = doc(this.firestore, `pets/${id}`);
    //deleta o documento
    return deleteDoc(petDocRef);
  }

  getCuidadores(): Observable<Cuidador[]>{
    //cria uma referência para a coleção 'items'
    const cuidadoresColletionRef = collection(this.firestore, 'cuidadores');

    //cria uma query para ordenar por 'createdAt' em ordem decrescente
    const q = query(cuidadoresColletionRef, orderBy('createdAt', 'desc'));

    //retorna os dados da coleção como um Observable, incluindo ID do documento
    return collectionData(q, {idField: 'id'}) as Observable<Cuidador[]>;
  }

  getCuidador(id: string): Observable<Cuidador | undefined>{
    // cria uma referência para o documento específico
    const cuidadorDocRef = doc(this.firestore, `cuidadores/${id}`);

    //retorna os dados do documento como um Observable, incluindo o ID do documento
    return docData(cuidadorDocRef, {idField: 'id'}) as Observable<Cuidador | undefined>;
  }

  // adiciona um novo item
  addCuidador(cuidador: Cuidador){
    const cuidadoresCollectionRef = collection(this.firestore, 'cuidadores');
    //adiciona um novo documento à coleção
    return addDoc(cuidadoresCollectionRef, { ...cuidador, createdAt: Date.now()})
  }


  // atualiza um item existente
  updateCuidador(cuidador: Cuidador){
    //cria uma referência para o documento específico
     const cuidadorDocRef = doc(this.firestore, `cuidadores/${cuidador.id}`);

    //atualiza o documento
    return updateDoc(cuidadorDocRef, {name: cuidador.name, phone: cuidador.phone, experience: cuidador.experience, especialty: cuidador.especialty});
  }

  //deleta um item pelo id
  deleteCuidador(id: string){
    //cria uma referência para o documento específico
    const cuidadorDocRef = doc(this.firestore, `cuidadores/${id}`);
    //deleta o documento
    return deleteDoc(cuidadorDocRef);
  }
}
