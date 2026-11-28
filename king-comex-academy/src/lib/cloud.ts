const url='https://xhwkskwkivpxofmsedwx.supabase.co';
const key='sb_publishable_FCxclLfwtPzgKZ4wLBksRw_eyjvNQxs';
let session:any=null;
async function request(path:string,method='GET',body?:unknown,auth=false){
 const res=await fetch(url+path,{method,headers:{apikey:key,'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+session.access_token}:{}),...(method==='POST'&&path.startsWith('/rest/')?{Prefer:'resolution=merge-duplicates,return=minimal'}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const raw=await res.text();let data:any;try{data=JSON.parse(raw)}catch{data=null}
 if(!res.ok)throw Error(data?.msg||data?.message||'Falha na conexão ('+res.status+')');
 return data;
}
export async function login(email:string,password:string){session=await request('/auth/v1/token?grant_type=password','POST',{email,password});return session.user.email}
export async function signup(email:string,password:string){await request('/auth/v1/signup','POST',{email,password});}
export function connected(){return !!session}
export async function logout(){try{if(session)await request('/auth/v1/logout','POST',undefined,true)}finally{session=null}}
export async function upload(state:unknown){if(!session)throw Error('Entre primeiro.');await request('/rest/v1/academy_state?on_conflict=user_id','POST',{user_id:session.user.id,state,updated_at:new Date().toISOString()},true)}
export async function download(){if(!session)throw Error('Entre primeiro.');const rows=await request('/rest/v1/academy_state?select=state&user_id=eq.'+encodeURIComponent(session.user.id),'GET',undefined,true);return rows?.[0]?.state??null}
