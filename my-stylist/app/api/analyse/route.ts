import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    const { image, profile, context } = await req.json();
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({error:'Add OPENAI_API_KEY to your environment variables to enable photo analysis.'},{status:503});
    if (!image || typeof image !== 'string' || !image.startsWith('data:image/')) return NextResponse.json({error:'Please upload an outfit photo.'},{status:400});
    const response = await fetch('https://api.openai.com/v1/responses', {
      method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${process.env.OPENAI_API_KEY}`},
      body:JSON.stringify({model:'gpt-4.1-mini',input:[{role:'system',content:[{type:'input_text',text:`You are a candid, constructive personal stylist. Assess only what is visible; do not infer body measurements or make body-shaming comments. Explain why something works or does not. Distinguish certain observations from uncertain ones due to lighting, pose or image quality. Use this profile as a provisional guide, not an absolute rule: ${JSON.stringify(profile)}. User context: ${context||'No extra context'}. Return concise, useful feedback with headings: Overall verdict; What works; What is not working and why; Three practical tweaks; Colour verdict; Fit and proportion verdict; Wardrobe action (Keep / Tweak / Replace, with reasoning). Avoid recommending replacement merely because of a colour preference; prioritise styling and use-value.`}]},{role:'user',content:[{type:'input_text',text:'Please assess this outfit.'},{type:'input_image',image_url:image}]}],text:{format:{type:'text'}}})
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({error:data.error?.message||'Photo analysis failed.'},{status:response.status});
    const result = data.output?.flatMap((x:any)=>x.content||[]).find((x:any)=>x.type==='output_text')?.text || 'No stylist feedback was returned.';
    return NextResponse.json({result});
  } catch { return NextResponse.json({error:'Something went wrong while analysing the outfit.'},{status:500}); }
}
