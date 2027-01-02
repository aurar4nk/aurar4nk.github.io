(()=>{"use strict";
const brandKeep=[
"AURA R4NK","AURA PLAYERS","AURA NEWS","AURA COMMUNITY","AURA CONTROL","AURA ACADEMY",
"AURA EVENTS","AURA LIVE","AURA CUP","AURA STORE","AURA WALLET","AURA SECURITY",
"AURA TRANSFERS","AURA CLANS","AURA SUPPORT","AURA STAFF","A4K"
];
const dictionary=[
["Staff & Management","Equipo y administración"],["Hall of Fame","Salón de la fama"],["Forgot password","Olvidé mi contraseña"],
["Reset password","Restablecer contraseña"],["New password","Nueva contraseña"],["Confirm password","Confirmar contraseña"],
["Sign in","Iniciar sesión"],["Sign up","Crear cuenta"],["Log in","Iniciar sesión"],["Log out","Cerrar sesión"],
["Team name","Nombre del equipo"],["Player profile","Perfil del jugador"],["Player stats","Estadísticas del jugador"],
["No results found","No se encontraron resultados"],["No active tournaments","No hay torneos activos"],
["No pending applications","No hay postulaciones pendientes"],["Loading...","Cargando..."],["Please wait","Por favor, esperá"],
["Try again later","Intentá nuevamente más tarde"],["Something went wrong","Ocurrió un error"],["Not found","No encontrado"],
["Sponsors","Patrocinadores"],["Sponsor","Patrocinador"],["Matches","Partidas"],["Match","Partida"],["Modality","Modalidad"],["Mode","Modo"],["Format","Formato"],["Prize","Premio"],["Captain","Capitán"],["Score","Puntaje"],["Placement","Posición"],["Position","Posición"],["Schedule","Calendario"],["Events","Eventos"],["Moderation","Moderación"],["Content","Contenido"],["Verification","Verificación"],["Sanction","Sanción"],["Warning","Advertencia"],["Suspension","Suspensión"],["Ban","Bloqueo"],["Transactions","Movimientos"],["Transaction","Movimiento"],["Activity","Actividad"],["History","Historial"],["Current","Actual"],["Upcoming","Próximo"],["Completed","Finalizado"],["Cancelled","Cancelado"],["In progress","En curso"],["Waiting user","Esperando respuesta"],["Unread","Sin leer"],["Read","Leído"],["Stream","Transmisión"],["Platform","Plataforma"],["News","Novedades"],["Privacy","Privacidad"],["Security","Seguridad"],["Competition","Competencia"],["Competitive","Competitivo"],["Co-founder","Co-fundador"],["Co Founder","Co-fundador"],["Founder","Fundador"],["Manager","Administrador"],
["Human Resources","Recursos Humanos"],["HR","Recursos Humanos"],["Coach","Entrenador"],["Support","Soporte"],
["Players","Jugadores"],["Player","Jugador"],["Staff","Equipo"],["Team","Equipo"],["Teams","Equipos"],
["Members","Integrantes"],["Member","Integrante"],["Applications","Postulaciones"],["Application","Postulación"],
["Search","Buscar"],["Save","Guardar"],["Delete","Eliminar"],["Edit","Editar"],["Create","Crear"],
["Update","Actualizar"],["Cancel","Cancelar"],["Close","Cerrar"],["Open","Abierto"],["View","Ver"],
["Send","Enviar"],["Message","Mensaje"],["Messages","Mensajes"],["Password","Contraseña"],
["Email","Correo"],["Profile","Perfil"],["Settings","Ajustes"],["Home","Inicio"],["Back","Volver"],
["Next","Siguiente"],["Previous","Anterior"],["Select","Seleccionar"],["Choose","Elegir"],
["Upload","Subir"],["Download","Descargar"],["Welcome","Bienvenido"],["About","Nosotros"],
["Contact","Contacto"],["Dashboard","Panel"],["Manage","Administrar"],["Season","Temporada"],
["Seasons","Temporadas"],["Reward","Recompensa"],["Achievement","Logro"],["Achievements","Logros"],
["Ticket","Solicitud"],["Tickets","Solicitudes"],["Report","Denuncia"],["Reports","Denuncias"],
["Guide","Guía"],["Guides","Guías"],["Publish","Publicar"],["Published","Publicado"],
["Draft","Borrador"],["Pending","Pendiente"],["Approved","Aprobado"],["Rejected","Rechazado"],
["Active","Activo"],["Inactive","Inactivo"],["Reviewing","En revisión"],["Resolved","Resuelto"],
["Dismissed","Descartado"],["Requested","Solicitado"],["Confirmed","Confirmado"],
["Fulfilled","Entregado"],["Registration","Inscripción"],["Payment","Pago"],["Payments","Pagos"],
["Proof","Comprobante"],["Results","Resultados"],["Result","Resultado"],["Tournament","Torneo"],
["Tournaments","Torneos"],["Points","Puntos"],["Kills","Bajas"],["Eliminations","Eliminaciones"],
["Region","Región"],["Country","País"],["Age","Edad"],["Name","Nombre"],["Status","Estado"],
["Role","Cargo"],["Season","Temporada"],["Wallet","Billetera"],["Store","Tienda"],
["Ranking","Clasificación"],["Live","En vivo"],["Cup","Copa"],["Media","Medios"],
["Partners","Socios"],["Transfers","Fichajes"],["Transfer","Fichaje"],["Academy","Academia"],
["Roster","Plantilla"],["Rusher","Asaltante"],["Sniper","Francotirador"],["IGL","Líder de juego (IGL)"],
["No messages yet","Todavía no hay mensajes"],["No tournaments published","Todavía no hay torneos publicados"],
["No players found","No se encontraron jugadores"],["No data available","No hay datos disponibles"],
["Your account","Tu cuenta"],["Your profile","Tu perfil"],["Your team","Tu equipo"],
["Your password","Tu contraseña"],["Please select","Por favor, seleccioná"],["Select an option","Seleccioná una opción"],
["Error","Error"],["Success","Correcto"],["Failed","No se pudo"],["Account","Cuenta"],
["Login","Acceso"],["Logout","Cerrar sesión"],["Register","Registrarse"],["Forgot","Olvidé"],
["Required","Obligatorio"],["Optional","Opcional"],["Apply","Aplicar"],["Show","Mostrar"],
["Hide","Ocultar"],["Enter","Ingresar"],["Join","Unirme"],["Following","Siguiendo"],
["Followers","Seguidores"],["Following","Seguidos"],["Verified","Verificado"]
].sort((a,b)=>b[0].length-a[0].length);
function translate(value){
 if(!value||typeof value!=="string")return value;
 const saved=[];
 let out=value;
 brandKeep.forEach((brand,i)=>{const re=new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi");out=out.replace(re,m=>{const key="ZZBRAND"+i+"ZZ";saved.push([key,m]);return key;});});
 for(const [en,es] of dictionary){
  const re=new RegExp("(^|[^\\p{L}\\p{N}_])("+en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+ ")(?=$|[^\\p{L}\\p{N}_])","giu");
  out=out.replace(re,(m,prefix)=>prefix+es);
 }
 saved.forEach(([key,brand])=>{out=out.replaceAll(key,brand);});
 return out;
}
function run(root=document){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{const p=node.parentElement;if(!p||p.closest("script,style,code,pre,textarea,[data-no-translate]"))return;const next=translate(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;});
 root.querySelectorAll?.("input[placeholder],textarea[placeholder],[title],[aria-label],button[value],input[type=button],input[type=submit]").forEach(el=>{
  ["placeholder","title","aria-label","value"].forEach(attr=>{if(el.hasAttribute(attr)){const old=el.getAttribute(attr),next=translate(old);if(next!==old)el.setAttribute(attr,next);}});
 });
}
document.documentElement.lang="es";
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>run(),{once:true});else run();
const observer=new MutationObserver(records=>{for(const record of records){if(record.type==="characterData"){const p=record.target.parentElement;if(p&&!p.closest("script,style,code,pre,textarea,[data-no-translate]")){const next=translate(record.target.nodeValue);if(next!==record.target.nodeValue)record.target.nodeValue=next;}}else record.addedNodes.forEach(n=>{if(n.nodeType===Node.TEXT_NODE){const p=n.parentElement;if(p&&!p.closest("script,style,code,pre,textarea,[data-no-translate]")){const next=translate(n.nodeValue);if(next!==n.nodeValue)n.nodeValue=next;}}else if(n.nodeType===Node.ELEMENT_NODE)run(n);});}});
observer.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();