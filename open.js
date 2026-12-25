'use strict'
// The fragment stays in this browser. Never interpolate arbitrary fragment text.
const get=id=>document.getElementById(id)
const labels={
 en:['Try ','Clay Toy','Plushie','Toy Bricks','Crochet','Watercolor','Anime','Puzzle','Try a sample or use a drawing of your own on Android.','Open Magic Drawings','Get it on Google Play','Looking for the picture?','It’s attached to the original message. Save it there, then choose it in Magic Drawings. This page never receives the picture.','For parents','Privacy policy','Play with a drawing'],
 de:['Probiere ','Knetfigur','Plüschtier','Bausteine','Häkeln','Aquarell','Anime','Puzzle','Probiere auf Android ein Beispiel oder eine eigene Zeichnung aus.','Magic Drawings öffnen','Bei Google Play laden','Wo ist das Bild?','Es ist in der Nachricht angehängt. Speichere es dort und wähle es in Magic Drawings aus. Diese Seite erhält das Bild nicht.','Für Eltern','Datenschutz','Spiele mit deiner Zeichnung'],
 es:['Prueba ','Plastilina','Peluche','Bloques','Ganchillo','Acuarela','Anime','Puzle','En Android puedes probar un ejemplo o un dibujo propio.','Abrir Magic Drawings','Descargar en Google Play','¿Buscas el dibujo?','Está adjunto al mensaje. Guárdalo y elígelo en Magic Drawings. Esta página no recibe la imagen.','Para padres','Privacidad','Juega con un dibujo'],
 fr:['Essaie ','Pâte à modeler','Peluche','Briques','Crochet','Aquarelle','Anime','Puzzle','Sur Android, choisis un exemple ou ton propre dessin.','Ouvrir Magic Drawings','Obtenir sur Google Play','Tu cherches le dessin ?','Il est joint au message. Enregistre-le puis sélectionne-le dans Magic Drawings. Cette page ne reçoit pas le dessin.','Pour les parents','Confidentialité','Joue avec un dessin'],
 it:['Prova ','Plastilina','Peluche','Mattoncini','Uncinetto','Acquerello','Anime','Puzzle','Prova un esempio o un tuo disegno su Android.','Apri Magic Drawings','Scarica da Google Play','Cerchi il disegno?','È allegato al messaggio. Salvalo e sceglilo in Magic Drawings. Questa pagina non riceve il disegno.','Per i genitori','Privacy','Gioca con un disegno'],
 nl:['Probeer ','Klei','Knuffel','Bouwstenen','Haken','Waterverf','Anime','Puzzel','Probeer een voorbeeld of je eigen tekening op Android.','Magic Drawings openen','Download via Google Play','Zoek je de tekening?','De tekening zit bij het bericht. Sla haar op en kies haar in Magic Drawings. Deze pagina ontvangt de tekening niet.','Voor ouders','Privacy','Speel met een tekening'],
 pt:['Experimenta ','Plasticina','Peluche','Blocos','Croché','Aguarela','Anime','Puzzle','No Android, experimenta um exemplo ou um desenho teu.','Abrir Magic Drawings','Obter no Google Play','Procuras o desenho?','Está em anexo na mensagem. Guarda-o e escolhe-o no Magic Drawings. Esta página não recebe o desenho.','Para os pais','Privacidade','Brinca com um desenho']
}
const language=(navigator.language||'en').split('-')[0]
const locale=Object.hasOwn(labels,language)?language:'en'
const strings=labels[locale]
document.documentElement.lang=locale
;['subtitle','open','install','tip','note','help','privacy'].forEach((key,i)=>get(key).textContent=strings[8+i])
const suffix=locale==='en'?'':'-'+(locale==='pt'?(/-BR$/i.test(navigator.language)?'pt-BR':'pt-PT'):locale)
const access={
  "en": "Only invited testers can install the app right now. The shared link works with Android version 0.7.1 or later.",
  "de": "Derzeit können nur eingeladene Testpersonen die App installieren. Der geteilte Link funktioniert ab Android-App-Version 0.7.1.",
  "fr": "Pour le moment, seules les personnes invitées au test peuvent installer l’application. Le lien partagé fonctionne à partir de la version Android 0.7.1.",
  "es": "Por ahora, solo las personas invitadas a la prueba pueden instalar la aplicación. El enlace compartido funciona a partir de la versión 0.7.1 de la aplicación para Android.",
  "it": "Per ora solo chi è stato invitato al test può installare l’app. Il link condiviso funziona dalla versione Android 0.7.1.",
  "nl": "Op dit moment kunnen alleen uitgenodigde testers de app installeren. De gedeelde link werkt vanaf versie 0.7.1 van de Android-app.",
  "pt-PT": "Por enquanto, só as pessoas convidadas para o teste podem instalar a aplicação. A ligação partilhada funciona a partir da versão 0.7.1 para Android.",
  "pt-BR": "Por enquanto, só quem recebeu o convite para o teste pode instalar o app. O link compartilhado funciona a partir da versão 0.7.1 para Android."
}
get('access').textContent=access[suffix.slice(1)||'en']
get('help').href='index'+suffix+'.html'
get('privacy').href='privacy'+suffix+'.html'
function update(){
 const fragment=location.hash.slice(1)
 const match=/^(clay|plush|blocks|yarn|watercolor|anime|puzzle)(?:-([1-9]|1\d|20))?$/.exec(fragment)
 const code=match?match[0]:'clay'
 const index=['clay','plush','blocks','yarn','watercolor','anime','puzzle'].indexOf(match?.[1])
 get('title').textContent=index<0?strings[15]:strings[0]+strings[1+index]
 get('open').href='intent://open/'+code+'#Intent;scheme=magicdrawings;package=app.magicdrawings.studio;S.browser_fallback_url='+encodeURIComponent(get('install').href)+';end'
}
window.addEventListener('hashchange',update)
update()
