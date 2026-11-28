export const DECLARATION_DEFAULT={importer:'',representation:'',procedure:'',invoice:'',currency:'CNY',ncm:'',description:'',quantity:0,customsValue:0,administrativeReview:'',evidence:''};
export type Declaration=typeof DECLARATION_DEFAULT;
export function declarationIssues(d:Declaration):string[]{
 const issues:string[]=[];
 if(!d.importer.trim())issues.push('Identifique a empresa fictícia.');
 if(d.representation!=='verificada')issues.push('Confirme habilitação e representação no cenário.');
 if(!['DI','DUIMP','DSI'].includes(d.procedure))issues.push('Selecione o procedimento após consultar a abrangência aplicável.');
 if(!d.invoice.trim())issues.push('Vincule a invoice.');
 if(!/^[0-9]{8}$/.test(d.ncm))issues.push('Informe oito dígitos de NCM; formato não comprova classificação.');
 if(d.description.trim().length<15)issues.push('Descreva material, função e características técnicas.');
 if(!Number.isInteger(d.quantity)||d.quantity<=0)issues.push('Quantidade inválida.');
 if(!Number.isFinite(d.customsValue)||d.customsValue<=0)issues.push('Valor aduaneiro inválido.');
 if(!['dispensa verificada','controle identificado'].includes(d.administrativeReview))issues.push('Analise o tratamento administrativo.');
 if(d.evidence.trim().length<10)issues.push('Registre fonte e justificativa da análise.');
 return issues;
}
