/**
 * Cloudflare Pages Function — proxy API quản lý dân cư.
 * Ưu tiên biến môi trường GAS_URL (Secret/Variable).
 * URL dự phòng được mã hóa Base64 ở phía máy chủ, không gửi xuống trình duyệt.
 */
const CORS=(request)=>({
  "Access-Control-Allow-Origin": new URL(request.url).origin,
  "Access-Control-Allow-Methods":"GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":"Content-Type",
  "Cache-Control":"no-store"
});
function decodeFallback(){return atob("aHR0cHM6Ly9zY3JpcHQuZ29vZ2xlLmNvbS9tYWNyb3Mvcy9BS2Z5Y2J6Z2JBWVNmNkdfcE0wblhQWm8xR3B5WjVac2Z2QTE5cWw5V01aQnlNYTZpWUlRbDFkZTliVUp5OFNQTjQ0a0RpY3R4Zy9leGVj");}
function gasUrl(env){return String((env&&(env.GAS_URL||env.GOOGLE_SCRIPT_URL))||decodeFallback()).trim();}
export async function onRequestOptions({request}){return new Response(null,{status:204,headers:CORS(request)});}
export async function onRequestGet({request,env}){
  const url=new URL(request.url);
  if(url.searchParams.get('action')==='ping')return new Response(JSON.stringify({ok:true,app:'QuanLyDanCu'}),{headers:{...CORS(request),'Content-Type':'application/json'}});
  try{const target=new URL(gasUrl(env));url.searchParams.forEach((v,k)=>target.searchParams.set(k,v));const r=await fetch(target,{redirect:'follow'});return new Response(await r.text(),{status:r.status,headers:{...CORS(request),'Content-Type':'application/json; charset=utf-8'}});}
  catch(e){return new Response(JSON.stringify({ok:false,error:'Không kết nối được Google Apps Script: '+e.message}),{status:502,headers:{...CORS(request),'Content-Type':'application/json'}});}
}
export async function onRequestPost({request,env}){
  try{const r=await fetch(gasUrl(env),{method:'POST',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8','Accept':'application/json'},body:await request.text()});return new Response(await r.text(),{status:r.status,headers:{...CORS(request),'Content-Type':'application/json; charset=utf-8'}});}
  catch(e){return new Response(JSON.stringify({ok:false,error:'Lỗi gửi dữ liệu: '+e.message}),{status:502,headers:{...CORS(request),'Content-Type':'application/json'}});}
}
