import{O as k,aV as E,a6 as L,aX as N,aZ as O,o as f,f as g,j as v,i as o,Q as r,ak as T,b as p,dz as A,d8 as P,c as V,p as x,q as S,am as $,z as l,J as q}from"../index-C_WmTrzT.js";import{l as z}from"./lodash-DRWsUV0K.js";import{T as U}from"./Toolbar-BguplNeu.js";import{D as w}from"./Alerts-Q8-I5p-V.js";import{R as G}from"./ReusableDataTable-C3h8iVjK.js";import{G as J}from"./GoBack-VvTQGxYo.js";import{l as j,f as D}from"./aetc_brought_in_dead_service-BDbDQbo-.js";import{_ as F}from"./_plugin-vue_export-helper-DlAUqK2U.js";const H={class:"bid-list-page"},K={class:"list-toolbar"},M={class:"list-toolbar-primary"},Q={key:0,class:"load-error",role:"alert"},X=k({__name:"BroughtDead",setup(Z){const d=E(),c=l([]);let a=0;const u=l(!1),n=l(""),m=l(0);let h=null;const _=["First Name","Last Name","Age","National ID","Place of Death","Date & Time of Death","Sex","Brought By","Confirmed By","Confirmation Date & Time","Actions"],y={responsive:!0,ordering:!1,buttons:[],pageLength:10,language:{emptyTable:"No patient on list",zeroRecords:"No matching brought in dead records found"}},B=e=>{const t=JSON.stringify({patientId:e.patientId,patientLookupIds:e.patientLookupIds});return`
        <div class="bid-row-actions">
            <button
                class="btn-table view-profile-btn"
                data-id='${t}'
                title="View death report"
                aria-label="View death report"
            >
                View
            </button>
            <button
                class="btn-table edit-demographics-btn"
                data-id='${t}'
                title="Edit death report"
                aria-label="Edit death report"
            >
                Edit
            </button>
        </div>
    `},I=q(()=>c.value.map(e=>[z.escape(e.firstName),e.surname,e.age,e.nationalId,e.placeOfDeath,D(e.dateOfDeath,e.timeOfDeath),e.gender,e.broughtBy,e.confirmedBy,D(e.dateOfConfirmation,e.timeOfConfirmation),B(e)])),i=async()=>{const e=++a;try{u.value=!0,n.value="";const t=await j();if(e!==a)return;c.value=t}catch(t){if(e!==a)return;console.error("Unable to load AETC brought in dead records",t),c.value=[],n.value="Brought in dead records could not be loaded. Check the connection and try again."}finally{e===a&&(m.value+=1,u.value=!1)}},C=async()=>{await d.push("/aetc/brought-dead/register")},b=e=>encodeURIComponent(String(e?.patientId||e?.patientLookupIds?.[0]||"")),R={"view-profile-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/view`)},"edit-demographics-btn":async e=>{const t=b(e);t&&await d.push(`/aetc/brought-dead/${t}/edit`)}},s=()=>void i();return L(async()=>{h=N(()=>void i()),window.addEventListener("online",s),window.addEventListener("offline",s),await i()}),O(()=>{++a,h?.(),window.removeEventListener("online",s),window.removeEventListener("offline",s)}),(e,t)=>(f(),g(r($),null,{default:v(()=>[o(U),o(r(T),{fullscreen:!0},{default:v(()=>[o(J,{title:"Brought In Dead Records"}),p("main",H,[p("div",K,[p("div",M,[o(w,{name:"Register BID",icon:r(A),fill:"solid",color:"success","onClicked:btn":C},null,8,["icon"])]),o(w,{name:"Refresh",icon:r(P),fill:"outline",loading:u.value,"onClicked:btn":i},null,8,["icon","loading"])]),n.value?(f(),V("div",Q,x(n.value),1)):S("",!0),(f(),g(G,{key:m.value,headers:_,data:I.value,options:y,actionHandlers:R,containerClass:"bid-table-wrap"},null,8,["data"]))])]),_:1})]),_:1}))}}),le=F(X,[["__scopeId","data-v-974d1f6a"]]);export{le as default};
