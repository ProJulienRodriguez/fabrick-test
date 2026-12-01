import { http } from '../../../shared/api';
import type { EmailingDetail } from '../model/emailing-detail';
import type { EmailingDetailGateway } from '../api/emailing-detail.gateway';

/** Taille d'une page lue (liste paginée du cœur commun, CONTRAT-LOT.md « Conventions »). */
const TAILLE_PAGE = 100;

interface PageDetail {
  elements: EmailingDetail[];
  total: number;
}

/** Toutes les lignes d'un envoi, page après page (`GET /emailing_detail/page`). */
async function lignesDeLEnvoi(idEntete: number, parCourrier: boolean): Promise<EmailingDetail[]> {
  const lignes: EmailingDetail[] = [];
  for (let page = 1; ; page += 1) {
    const filtre = `IDEMAILING_ENTETE=${encodeURIComponent(String(idEntete))}&ENVOIPARCOURRIER=${parCourrier}`;
    const lue = await http.get<PageDetail>(`/emailing_detail/page?page=${page}&taille=${TAILLE_PAGE}&tri=IDEMAILING_DETAIL&sens=asc&${filtre}`);
    lignes.push(...lue.elements);
    if (lue.elements.length === 0 || lignes.length >= lue.total) return lignes;
  }
}

/** Adaptateur HTTP du port : ressource /emailing_detail de l'API. */
export const emailingDetailHttp: EmailingDetailGateway = {
  list: () => http.get<EmailingDetail[]>("/emailing_detail"),
  create: (input) => http.post<EmailingDetail>("/emailing_detail", input),
  update: (id, input) => http.put<EmailingDetail>(`/emailing_detail/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/emailing_detail/${encodeURIComponent(id)}`),
  parEntete: lignesDeLEnvoi,
};
