import { apiClient } from './api/config';
import { FournisseurResponseDto, FournisseurRequestDto, AdresseRequestDto } from '../types/api';

export interface Fournisseur extends FournisseurResponseDto {}
export interface CreateFournisseurRequest extends FournisseurRequestDto {}

class FournisseurService {
  async getAllFournisseurs(): Promise<Fournisseur[]> {
    const response = await apiClient.get('/fournisseurs/showAll');
    return response.data;
  }

  async getFournisseurById(id: number): Promise<Fournisseur> {
    const response = await apiClient.get(`/fournisseurs/${id}`);
    return response.data;
  }

  async createFournisseur(fournisseurData: CreateFournisseurRequest, image?: File): Promise<Fournisseur> {
    const formData = new FormData();
    formData.append('nom', fournisseurData.nom);
    formData.append('prenom', fournisseurData.prenom);
    formData.append('email', fournisseurData.email);
    formData.append('adresse1', fournisseurData.adresse.adresse1);
    if (fournisseurData.adresse.adresse2) formData.append('adresse2', fournisseurData.adresse.adresse2);
    formData.append('ville', fournisseurData.adresse.ville);
    formData.append('codePostal', fournisseurData.adresse.codePostal);
    formData.append('pays', fournisseurData.adresse.pays);
    formData.append('numTel', fournisseurData.numTel);
    formData.append('entrepriseId', fournisseurData.entrepriseId.toString());
    if (image) formData.append('image', image);

    const response = await apiClient.post('/fournisseurs/create', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }

  async updateFournisseur(id: number, fournisseurData: Partial<CreateFournisseurRequest>, image?: File): Promise<Fournisseur> {
    const formData = new FormData();
    if (fournisseurData.nom) formData.append('nom', fournisseurData.nom);
    if (fournisseurData.prenom) formData.append('prenom', fournisseurData.prenom);
    if (fournisseurData.email) formData.append('email', fournisseurData.email);
    if (fournisseurData.adresse?.adresse1) formData.append('adresse1', fournisseurData.adresse.adresse1);
    if (fournisseurData.adresse?.adresse2) formData.append('adresse2', fournisseurData.adresse.adresse2);
    if (fournisseurData.adresse?.ville) formData.append('ville', fournisseurData.adresse.ville);
    if (fournisseurData.adresse?.codePostal) formData.append('codePostal', fournisseurData.adresse.codePostal);
    if (fournisseurData.adresse?.pays) formData.append('pays', fournisseurData.adresse.pays);
    if (fournisseurData.numTel) formData.append('numTel', fournisseurData.numTel);
    if (fournisseurData.entrepriseId) formData.append('entrepriseId', fournisseurData.entrepriseId.toString());
    if (image) formData.append('image', image);

    const response = await apiClient.put(`/fournisseurs/update/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }

  async deleteFournisseur(id: number): Promise<void> {
    await apiClient.delete(`/fournisseurs/delete/${id}`);
  }
}

export const fournisseurService = new FournisseurService();
export default fournisseurService;