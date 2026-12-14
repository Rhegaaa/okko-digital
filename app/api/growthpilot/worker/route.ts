import { NextResponse } from 'next/server';
import { live } from '@/lib/environment';
import { boundedJson } from '@/lib/requests';
import { z } from 'zod';
import { GROWTH_RELEASE } from '@/lib/growthpilot/content';
import { workerIdentity } from '@/lib/growthpilot/auth';
import { startRun,saveGenerated,verifyArticle,checkBacklink,finishRun,assertLease } from '@/lib/growthpilot/engine';
import { encryptedBackup } from '@/lib/growthpilot/backup';
import { inferGemini } from '@/lib/growthpilot/gemini';
export const maxDuration=120;
const body=z.object({release:z.string().max(100).optional(),op:z.enum(['start','infer','content','verify','backlink','finish','backup']),id:z.string().max(100).optional(),phase:z.enum(['writer','review','repair','reviewRepair']).optional(),system:z.string().min(10).max(20000).optional(),user:z.string().min(10).max(50000).optional(),opportunityId:z.string().max(100).optional(),content:z.unknown().optional(),critic:z.unknown().optional(),usage:z.object({input:z.number().int().min(0).max(100000),output:z.number().int().min(0).max(30000)}).optional(),error:z.string().max(1000).optional()});
export async function POST(req:Request){
  if (!live) return new NextResponse(null, {status:403});
  let owner:string;try{owner=await workerIdentity(req);}catch{return NextResponse.json({error:'Non autorisé'},{status:401});}
  if(Number(req.headers.get('content-length')||0)>100000)return NextResponse.json({error:'Requête trop volumineuse'},{status:413});
  const parsed=body.safeParse(await boundedJson(req,100000).catch(()=>null));if(!parsed.success)return NextResponse.json({error:'Requête invalide'},{status:400});
  const v=parsed.data;try{
    if(v.op==='backup')return NextResponse.json(await encryptedBackup());
    if(v.op==='start'){if(v.release!==GROWTH_RELEASE)throw Error('Version du moteur périmée ; lancement refusé.');return NextResponse.json(await startRun(owner));}await assertLease(owner);
    if(!v.id)throw Error('Identifiant requis.');
    if(v.op==='infer'){if(v.release!==GROWTH_RELEASE||!v.phase||!v.system||!v.user)throw Error('Génération invalide.');return NextResponse.json(await inferGemini(v.id,v.phase,v.system,v.user));}
    if(v.op==='content'){if(v.release!==GROWTH_RELEASE)throw Error('Version du moteur périmée ; aucun contenu accepté.');if(!v.opportunityId)throw Error('Sujet requis.');return NextResponse.json(await saveGenerated(owner,v.id,v.opportunityId,v.content,v.critic,v.usage||{input:0,output:0}));}
    if(v.op==='verify')return NextResponse.json(await verifyArticle(owner,v.id));
    if(v.op==='backlink')return NextResponse.json(await checkBacklink(owner,v.id));
    await finishRun(owner,v.id,v.error);return NextResponse.json({ok:true});
  }catch(e){console.error('GrowthPilot worker failed',e instanceof Error?e.message:'Unknown error');return NextResponse.json({error:e instanceof Error?e.message:'Échec du cycle'},{status:409});}
}
