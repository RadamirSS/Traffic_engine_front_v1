import {ImageResponse} from "next/og";
export async function GET(_request:Request,{params}:{params:Promise<{size:string}>}){
 const {size}=await params;if(size!=="192"&&size!=="512"&&size!=="180")return new Response(null,{status:404});
 const width=Number(size);return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"#10233b",color:"#79e2ce",fontSize:width*.32,fontWeight:700,letterSpacing:-width*.025}}>TE</div>,{width,height:width});
}
