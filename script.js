const questions = [
 {q:"W którym roku Napoleon został cesarzem Francuzów?",a:["1799","1804","1815","1821"],correct:1,explain:"W 1804 roku odbyła się koronacja Napoleona na cesarza Francuzów."},
 {q:"Na jakiej wyspie urodził się Napoleon?",a:["Sycylii","Korsyce","Malcie","Sardynii"],correct:1,explain:"Napoleon urodził się w Ajaccio na Korsyce w 1769 roku."},
 {q:"Jak nazywał się słynny zbiór praw związany z Napoleonem?",a:["Kodeks Napoleona","Kodeks Aten","Prawo Rzymskie II","Deklaracja Wiedeńska"],correct:0,explain:"Kodeks Napoleona, czyli francuski kodeks cywilny z 1804 roku, wywarł wpływ na systemy prawne wielu państw."},
 {q:"W której bitwie Napoleon poniósł ostateczną klęskę w 1815 roku?",a:["Austerlitz","Borodino","Waterloo","Trafalgar"],correct:2,explain:"Bitwa pod Waterloo w 1815 roku zakończyła okres Stu Dni i drogę Napoleona do władzy."},
 {q:"Gdzie Napoleon spędził ostatnie lata życia na zesłaniu?",a:["Elbie","Korsyce","Wyspie Świętej Heleny","Sardynii"],correct:2,explain:"Po klęsce pod Waterloo został zesłany na odległą Wyspę Świętej Heleny, gdzie zmarł w 1821 roku."},
 {q:"W jakim mieście urodził się Napoleon?",a:["Paryżu","Ajaccio","Marsylii","Lyonie"],correct:1,explain:"Napoleon urodził się w Ajaccio na Korsyce 15 sierpnia 1769 roku."},
 {q:"W którym roku Napoleon przejął władzę jako pierwszy konsul?",a:["1789","1795","1799","1804"],correct:2,explain:"W 1799 roku, po zamachu stanu 18 brumaire’a, Napoleon został pierwszym konsulem."},
 {q:"Jak nazywał się okres powrotu Napoleona do władzy w 1815 roku?",a:["Wielka Rewolucja","Sto Dni","Restauracja","Kongres Paryski"],correct:1,explain:"Okres między powrotem z Elby a ostateczną klęską w 1815 roku nazywa się Stu Dniami."},
 {q:"Z jaką dziedziną związany był Kodeks Napoleona?",a:["Prawem cywilnym","Medycyną","Astronomią","Żeglugą"],correct:0,explain:"Kodeks Napoleona był kodeksem prawa cywilnego i wpłynął na ustawodawstwo wielu państw."},
 {q:"Na jaką wyspę zesłano Napoleona po pierwszej abdykacji w 1814 roku?",a:["Elbę","Kretę","Maltę","Korsykę"],correct:0,explain:"Po abdykacji w 1814 roku Napoleon został zesłany na Elbę, skąd wrócił do Francji w 1815 roku."}
];
let current=0,score=0,answered=false;
const $=id=>document.getElementById(id);
function renderQuestion(){
 const item=questions[current];answered=false;
 $("question-count").textContent=`PYTANIE ${current+1} Z ${questions.length}`;
 $("score-live").textContent=`PUNKTY: ${score}`;
 $("progress-bar").style.width=`${current/questions.length*100}%`;
 $("question").textContent=item.q;
 $("answers").innerHTML="";
 item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=answer;b.addEventListener("click",()=>choose(i));$("answers").appendChild(b)});
 $("feedback").textContent="";$("hint").textContent="Wybierz jedną odpowiedź.";
 $("next-btn").disabled=true;$("next-btn").textContent=current===questions.length-1?"Zobacz wynik →":"Następne pytanie →";
}
function choose(index){
 if(answered)return;answered=true;const item=questions[current];
 document.querySelectorAll(".answer").forEach((b,i)=>{b.disabled=true;if(i===item.correct)b.classList.add("correct");if(i===index&&i!==item.correct)b.classList.add("wrong");if(i===index)b.classList.add("selected")});
 if(index===item.correct){score++;$("feedback").textContent="Dobrze! "+item.explain}else{$("feedback").textContent="Tym razem nie. "+item.explain}
 $("score-live").textContent=`PUNKTY: ${score}`;$("hint").textContent="Gotowe? Przejdź dalej.";$("next-btn").disabled=false;
}
$("next-btn").addEventListener("click",()=>{if(!answered)return;current++;if(current<questions.length){renderQuestion()}else{showResult()}});
function showResult(){
 $("quiz-box").hidden=true;$("result").hidden=false;$("progress-bar").style.width="100%";
 $("result-title").textContent=score===10?"Mistrzowsko!":score>=7?"Bardzo dobry wynik!":score>=4?"Dobry wynik!":"Dobra próba!";
 $("result-text").textContent=`Zdobywasz ${score} z ${questions.length} punktów. ${score===10?"Znasz najważniejsze fakty o Napoleonie!":score>=7?"Masz bardzo dobrą wiedzę o jego życiu i epoce.":score>=4?"Znasz już część faktów — przejrzyj jeszcze raz oś czasu i spróbuj ponownie.":"Wróć do tekstu na stronie i spróbuj ponownie. Każda próba to kolejna porcja wiedzy."}`;
 $("submit-status").textContent="Podaj nick, aby dodać wynik do tabeli najlepszych.";
 $("save-score-btn").disabled=false;
}
$("restart-btn").addEventListener("click",()=>{current=0;score=0;$("result").hidden=true;$("quiz-box").hidden=false;renderQuestion()});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"✕":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));

const config=window.NAPOLEON_CONFIG||{};
const backendReady=Boolean(config.supabaseUrl&&config.supabaseAnonKey&&
 !config.supabaseUrl.includes("TWOJ-PROJEKT")&&!config.supabaseAnonKey.includes("TWOJ-KLUCZ"));
const table="quiz_scores";
function safeText(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function formatDate(value){const d=new Date(value);return Number.isNaN(d.getTime())?"—":d.toLocaleDateString("pl-PL",{day:"2-digit",month:"2-digit",year:"numeric"});}
async function supabaseRequest(path,options={}){
 const response=await fetch(`${config.supabaseUrl}/rest/v1/${path}`,{
  ...options,headers:{"apikey":config.supabaseAnonKey,"Authorization":`Bearer ${config.supabaseAnonKey}`,"Content-Type":"application/json",...(options.headers||{})}
 });
 const text=await response.text();
 if(!response.ok){throw new Error(text||`Błąd serwera (${response.status})`);}
 if(!text)return null;
 return JSON.parse(text);
}
function renderLeaderboard(rows){
 const body=$("leaderboard-body");
 if(!rows.length){body.innerHTML='<tr><td colspan="4">Jeszcze nie ma wyników. Zagraj jako pierwszy!</td></tr>';return;}
 body.innerHTML=rows.map((row,i)=>`<tr><td>${i===0?"♛":i+1}</td><td>${safeText(row.nickname)}</td><td>${row.score}/${questions.length}</td><td>${formatDate(row.created_at)}</td></tr>`).join("");
}
async function loadLeaderboard(){
 if(!backendReady){
  $("leaderboard-status").textContent="Ranking wspólny nie jest jeszcze podłączony.";
  $("leaderboard-body").innerHTML='<tr><td colspan="4">Dodaj dane Supabase do pliku config.js — instrukcja znajduje się w README.</td></tr>';
  return;
 }
 try{
  const rows=await supabaseRequest(`${table}?select=nickname,score,created_at&order=score.desc,created_at.asc&limit=10`);
  renderLeaderboard(rows);$("leaderboard-status").textContent="TOP 10 · Wspólny ranking online";
 }catch(error){
  $("leaderboard-status").textContent="Nie udało się pobrać rankingu. Sprawdź konfigurację Supabase.";
  $("leaderboard-body").innerHTML='<tr><td colspan="4">Błąd połączenia z bazą. Sprawdź ustawienia i polityki dostępu.</td></tr>';
  console.error(error);
 }
}
async function saveScore(){
 if(!backendReady){$("submit-status").textContent="Najpierw podłącz Supabase — zobacz instrukcję w README.";return;}
 const nickname=$("player-name").value.trim().replace(/\s+/g," ");
 if(nickname.length<2||nickname.length>18){$("submit-status").textContent="Nick musi mieć od 2 do 18 znaków.";return;}
 if(!/^[\p{L}\p{N}_ -]+$/u.test(nickname)){$("submit-status").textContent="Użyj liter, cyfr, spacji, myślnika lub podkreślenia.";return;}
 $("save-score-btn").disabled=true;$("submit-status").textContent="Zapisywanie wyniku…";
 try{
  await supabaseRequest(table,{method:"POST",headers:{"Prefer":"return=minimal"},body:JSON.stringify({nickname,score})});
  $("submit-status").textContent="Wynik zapisany! Sprawdź swoje miejsce w rankingu poniżej.";
  await loadLeaderboard();
 }catch(error){
  $("submit-status").textContent="Nie udało się zapisać wyniku. Sprawdź konfigurację bazy.";
  $("save-score-btn").disabled=false;console.error(error);
 }
}
$("save-score-btn").addEventListener("click",saveScore);
loadLeaderboard();
renderQuestion();

const feedbackForm=$("feedback-form");
if(feedbackForm){
 feedbackForm.addEventListener("submit",async event=>{
  event.preventDefault();
  const data=new FormData(feedbackForm);
  const rating=Number(data.get("rating"));
  if(!backendReady){
   $("feedback-status").textContent="Aby zapisać ocenę i uwzględnić ją we wspólnych statystykach, najpierw podłącz Supabase zgodnie z README.";
   return;
  }
  const payload={rating,authority:String(data.get("authority")||""),trait:String(data.get("trait")||"")};
  const submit=feedbackForm.querySelector('button[type="submit"]');
  submit.disabled=true;
  $("feedback-status").textContent="Zapisywanie Twojej oceny…";
  try{
   await supabaseRequest("site_feedback",{method:"POST",headers:{"Prefer":"return=minimal"},body:JSON.stringify(payload)});
   $("feedback-status").textContent=`Dziękujemy! Twoja ocena ${rating}/5 została zapisana i zwiększyła wspólne statystyki.`;
   feedbackForm.reset();
   await loadFeedbackStats();
  }catch(error){
   $("feedback-status").textContent="Nie udało się zapisać oceny. Sprawdź konfigurację Supabase i spróbuj ponownie.";
   console.error(error);
  }finally{submit.disabled=false;}
 });
}

function renderFeedbackStats(stats){
 const total=Number(stats.total||0);
 const average=stats.average===null||stats.average===undefined?null:Number(stats.average);
 const counts=stats.rating_counts||{};
 $("feedback-total").textContent=String(total);
 $("feedback-average").textContent=average===null?"—":average.toFixed(1);
 document.querySelectorAll(".rating-bar-row").forEach(row=>{
  const rating=Number(row.querySelector("span").textContent.trim()[0]);
  const count=Number(counts[String(rating)]||0);
  const pct=total?count/total*100:0;
  row.querySelector("i").style.width=pct+"%";
  row.querySelector("b").textContent=String(count);
 });
 $("feedback-stats-status").textContent=backendReady
  ?"Statystyki obejmują zapisane oceny wszystkich odwiedzających."
  :"Podłącz Supabase, aby zbierać i wyświetlać wspólne oceny.";
}
async function loadFeedbackStats(){
 if(!backendReady){renderFeedbackStats({total:0,average:null,rating_counts:{}});return;}
 try{
  const result=await supabaseRequest("rpc/get_feedback_stats",{method:"POST",body:"{}"});
  renderFeedbackStats(result);
 }catch(error){
  $("feedback-stats-status").textContent="Nie udało się pobrać statystyk. Sprawdź instrukcję konfiguracji w README.";
  console.error(error);
 }
}
loadFeedbackStats();