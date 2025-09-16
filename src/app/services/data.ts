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
export interface Item{
  id?: string;
  name: string;
  description: string;
  createdAt?: number;
}

@Injectable({
  providedIn: 'root'
})
export class Data {

  constructor(private firestore: Firestore){

  }

  //retorna todos os itens
  getItems(): Observable<Item[]>{
    //cria uma referência para a coleção 'items'
    const itemsColletionRef = collection(this.firestore, 'items');

    //cria uma query para ordenar por 'createdAt' em ordem decrescente
    const q = query(itemsColletionRef, orderBy('createdAt', 'desc'));

    //retorna os dados da coleção como um Observable, incluindo ID do documento
    return collectionData(q, {idField: 'id'}) as Observable<Item[]>;
  }

  getItem(id: string): Observable<Item | undefined>{
    // cria uma referência para o documento específico
    const itemDocRef = doc(this.firestore, `items/${id}`);

    //retorna os dados do documento como um Observable, incluindo o ID do documento
    return docData(itemDocRef, {idField: 'id'}) as Observable<Item | undefined>;
  }

  // adiciona um novo item
  addItem(item: Item){
    const itemsCollectionRef = collection(this.firestore, 'items');
    //adiciona um novo documento à coleção
    return addDoc(itemsCollectionRef, { ...item, createdAt: Date.now()})
  }


  // atualiza um item existente
  updateItem(item: Item){
    //cria uma referência para o documento específico
     const itemDocRef = doc(this.firestore, `items/${item.id}`);

    //atualiza o documento
    return updateDoc(itemDocRef, {name: item.name, description: item.description})
  }

  //deleta um item pelo id
  deleteItem(id: string){
    //cria uma referência para o documento específico
    const itemDocRef = doc(this.firestore, `items/${id}`);
    //deleta o documento
    return deleteDoc(itemDocRef);
  }
}
