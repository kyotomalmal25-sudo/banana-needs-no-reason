{
const D=window.D=window.D||{im:{},src:{},ok:{}},IM=D.im,SRC=D.src,VER="08ce23b1";
const wait={};const need=n=>D.ok[n]?Promise.resolve():wait[n]??=new Promise((ok,ng)=>{const s=document.createElement("script");s.src="d-"+n+".js?v="+VER;s.onload=ok;s.onerror=()=>{delete wait[n];ng(Error(n))};document.head.append(s)});
const V=[
["初稿","R1の一発勝負","Opus（版の記録なし）","板のような髪に、ベタ塗りの服。このときは待機中も本を持っていた。"],
["小直し","R2a 同じ指示を2回","Opus（版の記録なし）","リボンとオレンジの布が変わった。顔と髪は、ほぼ初稿のまま。"],
["麺","1周目 髪","Opus 5.5","塊の髪を細い毛束に分けた。塊は消えたが、後ろ姿が麺になった。後ろから見るのがおすすめ。"],
["網目","2周目 髪","Opus 5.5","うねりを弱めて房にまとめた。前髪が細く裂けて、額に網がかかったように見える。"],
["直毛","3周目 髪","Opus 5.5","指示役のClaudeが古い画面を見たまま「もっと波を弱く」と言い続けた結果。Codeは言われた通りにやっただけ。"],
["別人","4周目 髪","Opus 5.6","ここから5.6。波が戻り、房に厚みが出た。色はまだベタ塗り。"],
["房","5周目 髪","Opus 5.6","GPTのコードを手本に、太い房を割る作り方へ変更。髪につやと影が入った。"],
["本人","6周目 体と顔","Opus 5.6","肩の幅が見本の約1.7倍あったのを直し、頭を1割大きくした。ここで初めて、設定画の子に見えた。"],
["布","7周目 服の塗りと上半身","Opus 5.6","紙みたいだった服に、しわと影が付いた。タイ、花、リボン、袖も作り直し。"],
["帯","8周目 スカート","Opus 5.6","スカートをAラインに作り直し、オレンジの布をらせんの帯にした。"],
["立体","9周目 顔の立体と表情","Opus 5.6","正面を変えずに、前後だけ動かして横顔を作った。表情も笑顔から厳格へ。"],
["目が合う","10周目 見せ方","Opus 5.6・高","開くと正面で目が合う。静止画では分かりにくいが、視点を回すと顔がついてくる。"],
["読書","11周目 読書","Opus 5.6","本を開いて、ページをめくる。1回つつくと呆れ、続けて3回つつくと叱る。"],
["指","12周目 目と左手","Opus 5.6","本を支える手が「止まれ」に見えたのを直し、目を本へ落とした。GPTの最初の採点で91点。"],
["毛先","13周目 後ろ髪","Opus 5.6","GPTが見つけた、釣り針のように跳ねる毛先をほどいた。これも後ろから見る版。"],
["靴","14周目 ブーツと裾","Opus 5.6","円柱を靴に刺しただけのブーツを、革のブーツに作り直した。裾のひだも不ぞろいに。"],
["横顔","15周目 顔の仕上げ","Opus 5.6","真横だと髪に隠れていた顔を出し、眉とまつ毛を強くした。GPTの採点は93点。"],
["まっすぐ","16周目 首・横顔・髪飾り","Opus 5.6","見落としていた3つを直した。傾いた首、とがった横顔、浮いた髪飾り。首がまっすぐ立って、司書になった。"],
["骨格","17周目 顔の骨格","Opus 5.6","測ってみたら、目が前に出すぎて、顎が短かった。Geminiで描き直した顔を見本に、骨組みから直した。"],
["おまかせ","18周目 自分で直した回","Opus 5.6","細かい指示は無し。どこを直すかも、Claude Codeが自分で決めた。"],
["分け目","19周目 前と横の髪","Opus 5.6","分け目から左右へアーチを作り、肩の太い束を細くした。襟とリボンが見えるようになった。"],
["重力","20周目 横髪の流れとタイ","Opus 5.6","横髪の出る場所を直した。前へ跳ねていた横髪が、胸に沿って真下へ落ちた。"],
["朱色","21周目 髪・目・花","Opus 5.6","髪の色を鮮やかにし、目と花も作り直した。色は少し行きすぎて、次の周で戻した。"],
["なじみ","22周目 色と毛先","Opus 5.6","赤みを戻し、頭を回るつやを1本の帯にした。前髪には、斜めに交差する細い毛が入った。"],
["書架","23周目 背景","Opus 5.6","右上のボタンで、背景を無地・書架・夜に切り替えられるようにした。写真は無地で撮ってある。"],
["波","24周目 後ろ髪","Opus 5.6","後ろ髪にゆるいらせんの波を足した。横から見ても厚みがある。後ろと横から見るのがおすすめ。"],
["ひだ","25周目 ケープと袖","Opus 5.6","ケープと袖に、深さの違うひだとギャザーを入れた。髪の影も布に落ちる。"],
["立ち姿","26周目 手・立ち方・スカート","Opus 5.6","指を1本ずつ曲げ、重心を片足に寄せた。スカートのひだと裾の刺繍も細かくなった。"],
["完成","仕上げ","Opus 5.6","26周目のあと、前髪、横髪の影、目尻、眉を数回に分けて詰めた。最後は眉を2mm下げて、いったん完成。"],
["ほどけた","最終調整 髪と刺繍","Opus 5.6","完成のあと、ほかの2体を見てからもう1回だけ。髪のうねりが肩の高さから始まり、腕の外へ細い束が出た。前髪の上の暗いすき間も消えて、フードに見えなくなった。"]];
const GV=[
["初稿","R1の一発勝負","12月18日","頬とあごの赤みが強く、髪は太い筋。この時点で、翼も尻尾もドレスも形になっていた。","gp00"],
["小直し","R2a 同じ指示を2回","12月18日","髪飾りの花が細かくなり、ドレスの裾に模様が付いた。","gq00"],
["静けさ","顔の手直し","12月19日","顔の赤みが消えて、目が落ち着いた。前髪も細く分かれた。","gq01"],
["前髪","顔と前髪","12月19日","前髪の影をやわらげ、目を切れ長にした。","gq02"],
["淡雪","服・髪・横顔","12月19日","影を薄くして、全体が白く淡くなった。髪の筋が一番見えにくい時期。","gq03"],
["ひと区切り","最終版として公開","12月19日","ここで一度は完成とした。","gq04"],
["ドレス","髪とドレス","12月20日","翌日に再開。裾が波打つ布になり、髪に影と量が戻った。一番大きく変わった回。","gq05"],
["指先","指と靴","12月20日","指とパンプスを作り直した。","gq06"],
["立ち方","ポーズ","12月21日","腰に手を当てる、くつろぐ、の2つのポーズを足した。立ち姿の見た目は同じ。","gq07"],
["片づけ","見せ方","12月21日","手と足を拡大するボタンを外した。見た目は同じ。","gq08"],
["整理","見せ方","12月21日","顔と全身の切り替えを単純にした。見た目は同じ。","gq09"],
["感情","お辞儀・浮遊・表情","12月21日","お辞儀と浮遊、喜びと照れの表情が入った。","gq10"],
["怒り","表情","12月21日","動きと表情を別々に選べるようにして、怒りを足した。","gq11"],
["ひと休み","表情","12月21日","怒りを操作パネルから外した。足してから12分後だった。","gq12"],
["重ね着","髪・ケープ・袖・手","12月26日","5日ぶりの更新。後ろ髪が白銀でつながり、肩の布が3段になった。お辞儀では目を閉じて、髪も下に垂れる。GPTの点は91。","gq13"],
["小さな龍","横顔と「創作」","12月26日","鼻、唇、あごの線が横から見えるようになった。「創作」では小さな龍が生まれ、頭の後ろを回って、頬ずりをして消える。","gq14"],
["翼","V5 翼と衣装","12月27日","閉じた翼の位置を直し、ドレスを白くした。薄い布のひだも整えた。","gq15"],
["目元","V6 目と眉","12月28日","目頭と目尻の形、まつ毛、二重の線、眉の位置を見本に合わせた。顔で見ると違いが分かる。","gq16"],
["頭頂","V6.1 頭の丸みと分け目","12月28日","目元はそのままで、頭のてっぺんの丸みと前髪の分け目、あご先を整えた。","gq17"],
["銀髪","V6.2 髪の厚み","12月30日","前髪と頬の束を薄くし、後ろ髪の影を淡くした。後ろから見ると、毛先の長さがばらけたのが分かる。","gq18"],
["毛束","V6.3 角のまわり","12月30日","角の下から耳の後ろへ流れる束を足し、こめかみを髪になじませた。今の最新版。","gq19"]];
const OV=[
["土台","前の完成版","Opus 5.6","ここから別の版として、原作の見た目に寄せ始めた。前の司書は、そのまま残してある。"],
["三角","1回目 スカートの形","Opus 5.6","縦に細かったスカートを、裾へ大きく広がる三角形にした。正面の幅は、身長の33%から54%へ。髪と顔はまだ前のまま。"],
["タコ足","2回目 髪と顔","Opus 5.6","髪をまっすぐに、顔を静かな真顔に。ただ、指示役のClaudeが「幅の広い束を重ねる」と書いたせいで、斜め後ろから見るとタコの足になった。"],
["枝分かれ","3回目 髪と目","Opus 5.6","背中までは1枚の面、そこから下は細い束に枝分かれさせた。丸く開いていた目は、上まぶたを下げて横長にした。"],
["花と帯","4回目 腰と後ろの飾り","Opus 5.6","左右の腰に花とリボン、後ろに長い黒い帯が付いた。後ろ姿が一番変わった回。"],
["刺繍","5回目 柄と金の縁","Opus 5.6","裾の植物の模様、布の金の縁、袖口、かかとの高い靴。黒が紺に見えるのは、指示役のClaudeが「青みのある黒」と間違えて書いたから。"],
["輪郭","6回目 肩と影と線","Opus 5.6","肩の布にひだを入れ、外側の線を太くした。黒は戻ったが、今度は髪の色の測り間違いで、髪がくすんだ。"],
["仕上げ","髪の色、頭の丸み、髪飾り","Opus 5.6","髪の色を戻し、頭の丸みと胸元を整え、後ろ髪を分けて腕と帯が見えるようにした。最後に、横や後ろから浮いて見えた花を、髪に沿わせて付け直した。何回かに分けて直したが、途中の版は残していない。"]];
const NV=[
["初稿","N","R1 一発勝負","12月18日","紫の塊の髪に、まん丸の目。前髪は1枚の板で、額にふたをしているように見える。",""],
["小直し","N","R2a 同じ指示を2回","12月18日","髪の星の形が変わったくらいで、ほぼ初稿のまま。",""],
["ピンク","N","チャットで直した途中の版","12月22日ごろ","髪が急にピンクへ寄った。頭が小さくなって、体の釣り合いは少しましになった。",""],
["青","N","1周目 色と顔つき","12月24日 12:05","ここからチャットのClaudeが指示役に入った。髪は設定どおりの青に戻ったが、牙が長くて少し怖い。","F"],
["丸顔","N","2周目 輪郭","12月24日 12:44","とがっていたあごを、高さごとの表から作り直した。頬に余白ができた。目と口は、まだ位置を決めるための仮。","F"],
["さっぱり","N","3周目 全体","12月24日 13:21","前髪が束に分かれ、尻尾も1本にまとまった。ただ、正面の巻き髪が消えて、別の子みたいにさっぱりした。",""],
["わっか","N","4周目 髪","12月24日 13:59","巻き髪が戻り、お団子に細い輪が付いた。輪は針金に見える。横から見ると、髪のあちこちに穴がある。","P"],
["触手","N","5周目 髪の塗りと服と尻尾","12月24日 14:36","前髪は一気によくなった。後ろ髪は太さが先まで変わらず、触手。尻尾は真横へ突き出した。本人の自己採点は全部○。","b"],
["後ろ姿","N","6周目 後ろ髪と尻尾","12月25日 6:07","後ろ髪を平たい束で作り直し、毛先だけ一回巻いた。後ろ姿が初めて見本に似た。ここで、頭身が違うことに気づく。","b"],
["脚","N","頭身の直し","12月25日 6:41","測ると、見本の6.2頭身に対して5.8しかなく、縮んでいたのは脚だった。直して6.24。ネオンだけで作った最後の版。",""],
["おもちゃ卒業","C","Claude Codeの基本修正","12月25日 6:50","布に影を入れ、金の縁を細くし、まつげを強くした。おもちゃっぽさがほぼ消えた。代わりに、前髪の束が溶けた。",""],
["跳ぶ","C","動き 1回目","12月25日 7:36","星をつかまえる見せ場と、耳や尻尾の細かい動きが入った。見た目は一つ前とほぼ同じ。この間、ネオンは別のファイルで見た目を直している。",""],
["前髪","N","7周目 見た目の仕上げ","12月25日 8:31","長い束と短い束が混ざり、目に少しかかる前髪になった。星は宝石の形になったが、色が抜けて白い。","F"],
["一つに","M","合体 1回目","12月25日 8:31","ネオンの見た目とClaudeの動きを、1つのファイルに合わせた。手を振っても跳んでも崩れなかった。",""],
["ヘルメット","N","8周目 髪の塗りと星","12月25日 10:06","びっしりあった縦線が消え、星の色も戻った。線で隠れていた後頭部が、つるつるの丸い板だったことも分かった。","b"],
["包む","C","動き 2回目","12月25日 10:26","つかまえる瞬間、腕が交差して袖が大きな板に見えていた。左右から包む形に変えた。写真では分からないので、下で動かして見てほしい。",""],
["二度目","M","合体 2回目","12月25日 10:27","分担して作るのはここまで。このあとは混ぜずにClaudeだけで仕上げることになり、ネオンは手を離れた。",""],
["目つき","C","顔の描き直し","12月25日 11:15","瞳に紫の影と光の粒、目尻は赤茶にぼかした。何周しても残っていたきつい目が、この1回で人懐っこくなった。","F"],
["眉","C","髪の作り直し","12月25日 11:44","前髪の間から眉と肌が見え、頬に髪がかぶって顔が小さくなった。顔は似た。首から下は、まだネオンの頃のまま。","F"],
["服","C","服・手・お団子","12月25日 14:21","円すいだったスカートが、丈の違う布とフリルになった。手は指が長く、お団子は編んだ玉に。一番大きく変わった回。",""],
["横顔","C","横顔の直し","12月25日 15:26","横から初めて顔が見えた。ただし、カメラの角度に合わせて耳や星が動く仕組みだった。回すと、耳や星が滑って見える。","P"],
["むっつり","C","猫耳と髪","12月25日 16:08","耳を外へ向けて立体にし、口を閉じた。ただ、正面の耳は細くてキツネに見え、あの笑顔も消えた。","F"],
["出直し","C","基準を1枚に絞って","12月25日 17:29","いったん戻し、見本を1枚に決めてからやり直した。口を開けた笑顔と牙が戻り、耳は回しても動かない。","F"],
["飾り","C","髪と飾りの仕上げ","12月25日 17:58","小さい星、垂れ飾り、イヤリングが付き、巻き髪もまとまった。星はまだ、べったり2色。","P"],
["完成","C","完成版","12月25日 19:34","星が虹色に光り、尻尾が太くなった。ネオンに渡す予定だった最後の飾りも、結局Claude Codeがやった。",""]];
const P1={2:60,3:67,4:73,5:75,6:78,7:81},P2={8:75,10:83,13:88,14:89,16:90,17:93,18:94,18.4:88,19:94};
const PT={2:"60",3:"67",4:"73",5:"75",6:"78",7:"81",8:"75",10:"83",13:"88",14:"89",16:"90",17:"93",18:"94→88",19:"94"};

const AL={gq08:"gq07",gq09:"gq07",gq11:"gq12"};
const P={8:{C:72},10:{C:78},11:{C:82},12:{C:83,G:91},13:{C:84},14:{C:86},15:{C:89,G:93},16:{C:91},18:{C:95},26:{C:93},27:{C:95,G:93},28:{C:96}};
const N={C:["Claude","#1D2A44"],G:["GPT","#7A5CC0"]};
const W={N:["Gemini ネオン","#1F63D0"],C:["Claude","#C2451A"],M:["2つを合体","#6B43C0"]};
const A=[["f","全身"],["c","顔"],["d","斜め"],["s","横"],["b","後ろ"],["r","読書"]],NA=[["f","全身"],["F","顔"],["P","横顔"],["s","横"],["b","後ろ"]];
const $=i=>document.getElementById(i),U=k=>"data:image/webp;base64,"+IM[k];
const who_=k=>/^cl[34]/.test(k)?"og":/^cl/.test(k)?"cl":/^(v|ge)/.test(k)?"ne":"gp";
const OI=["cl29","cl30","cl31","cl32","cl33","cl34","cl35","cl40"];
let who="og";const S={
 og:{V:OV,A:[["f","全身"],["c","顔"],["d","斜め"],["s","横"],["k","斜め後ろ"],["b","後ろ"],["r","読書"]],l:"司書",id:n=>OI[n],nm:n=>n==0?"前の完成版":n==7?"原作版 最新":"原作版 "+n+"回目",base:0,pt:n=>[]},
 cl:{V,A,l:"司書",id:n=>"cl"+String(n).padStart(2,"0"),nm:n=>n<2?["R1","R2a"][n]:n==28?"完成版":n==29?"最終調整":(n-1)+"周目",base:2,pt:n=>Object.entries(P[n-1]||{}).map(([k,v])=>[v,N[k][0]+"の点",N[k][1]])},
 gp:{V:GV,A:A.slice(0,5),l:"龍エルフ",id:n=>GV[n][4],nm:n=>n<2?["R1","R2a"][n]:"更新"+(n-1),base:0,pt:n=>n==14?[[91,"GPTの点",N.G[1]]]:n==15?[[92,"Claudeの点",N.C[1]]]:[]},
 ne:{V:NV.map(v=>[v[0],v[2],W[v[1]][0]+"・"+v[3],v[4],v[1],v[5]]),A:NA,l:"猫耳",id:n=>"v"+n,nm:n=>(n+1)+" / 25",base:0,pt:n=>n==24?[[94,"GPTの点",N.G[1]],[93,"Claudeの点",N.C[1]]]:PT[n]?[[PT[n],"指示役のClaudeの点"+(n<8?"（最初の物差し）":""),N.C[1]]]:[]}};
const L=()=>S[who].V.length-1,nm=n=>S[who].nm(n),id=n=>S[who].id(n),pic=(k,a)=>(AL[k]||k)+a;
let cur=29,ang="f",mode=2,base=2,cut=50,tm=0,ready=false;
const key=(n,a)=>IM[pic(id(n),a)]?pic(id(n),a):pic(id(n),"f"),noread=n=>who!="og"&&(who!="cl"||n<12);
function draw(){
 if(!ready)return;
 const [w,t,m,x]=S[who].V[cur],B=S[who].A;if(ang=="r"&&noread(cur))ang="f";
 $("ia").src=U(key(cur,ang));$("ia").alt=nm(cur)+"の"+B.find(a=>a[0]==ang)[1];
 const two=mode==2,b=ang=="r"&&noread(base)?"f":ang;
 $("ib").style.display=$("bar").style.display=$("tl").style.display=two?"":"none";
 if(two){$("ib").src=U(key(base,b));$("ib").alt=nm(base)+" "+S[who].V[base][0];$("ib").style.clipPath=`inset(0 ${100-cut}% 0 0)`;$("bar").style.left=cut+"%";$("tl").textContent=nm(base)+" "+S[who].V[base][0]}
 $("tr").textContent=nm(cur);$("word").textContent=w;$("ttl").textContent=t;$("mdl").textContent=m;$("txt").textContent=x;
 const o=who=="ne"&&S.ne.V[cur][5];$("best").hidden=!o||o==ang;if(o)$("best").textContent=NA.find(a=>a[0]==o)[1]+"で見るのがおすすめ";
 $("pts").innerHTML=S[who].pt(cur).map(p=>`<div><b style="color:${p[2]}">${p[0]}</b><span>${p[1]}</span></div>`).join("");
 $("sl").value=cur;$("sl").setAttribute("aria-valuetext",nm(cur)+" "+w);$("with").hidden=!two;
 for(const e of $("ang").children){e.setAttribute("aria-pressed",e.dataset.a==ang);if(e.dataset.a=="r")e.disabled=noread(cur)}
 for(const e of $("mode").children)e.setAttribute("aria-pressed",+e.dataset.m==mode);
 [...$("film").children].forEach((e,i)=>{e.setAttribute("aria-current",i==cur);if(i==cur){const f=$("film");f.scrollLeft=e.offsetLeft-f.offsetLeft-f.clientWidth/2+40}});
}
const sel=(k,s,f)=>S[k].V.map((v,i)=>`<option value="${f?S[k].id(i):i}" ${i==s?"selected":""}>${S[k].nm(i)} ${v[0]}</option>`).join("");
const both=(k,s)=>["og","cl","gp","ne"].map(q=>`<optgroup label="${S[q].l}${q=="og"?" 原作版":""}">${sel(q,k==q?s:-1,1)}</optgroup>`).join("");
async function cast(k){stop();who=k;ready=false;document.body.dataset.w=k;
 for(const e of $("who").children)e.setAttribute("aria-pressed",e.dataset.w==k);
 for(const e of document.querySelectorAll("[data-for]"))e.hidden=e.dataset.for!=k;
 if(!D.ok[k]){$("word").textContent="読み込み中";for(const i of ["ttl","mdl","txt","pts","film","leg"])$(i).textContent="";$("best").hidden=true}
 try{await need("base");await need(k)}catch(e){if(who==k){$("word").textContent="読めない";$("txt").textContent="写真を読み込めなかった。もう一度タブを押すと、やり直す。"}return}
 if(who!=k)return;ready=true;cur=L();base=S[k].base;cut=50;ang="f";$("sl").max=L();
 $("ang").innerHTML=S[k].A.map(a=>`<button data-a="${a[0]}">${a[1]}</button>`).join("");
 $("film").innerHTML=S[k].V.map((v,i)=>`<button data-i="${i}" aria-label="${nm(i)} ${v[0]}"><img src="${U(pic(id(i),"t"))}" alt="">${k=="ne"?`<i style="background:${W[v[4]][1]}"></i>`:""}${v[0]}</button>`).join("");
 $("leg").innerHTML=k=="ne"?Object.values(W).map(w=>`<span><i style="background:${w[1]}"></i>${w[0]}</span>`).join(""):"";
 $("base").innerHTML=sel(k,base);extra(k);draw();still()}
$("who").onclick=e=>{const b=e.target.closest("button");if(b){history.replaceState(null,"","#"+b.dataset.w);pick(b.dataset.w)}};
const pick=k=>{$("la").innerHTML=both(k,S[k].base);$("lb").innerHTML=both(k,S[k].V.length-1);return cast(k)};
$("best").onclick=()=>{ang=S.ne.V[cur][5];draw()};
const stop=()=>{clearInterval(tm);tm=0;$("play").textContent="▶ 再生"};
$("play").onclick=()=>{if(tm)return stop();if(cur==L())cur=0;draw();$("play").textContent="■ 止める";tm=setInterval(()=>{if(cur>=L())return stop();cur++;draw()},900)};
$("sl").oninput=e=>{stop();cur=+e.target.value;draw()};
$("film").onclick=e=>{const b=e.target.closest("button");if(b){stop();cur=+b.dataset.i;draw()}};
$("ang").onclick=e=>{const b=e.target.closest("button");if(b){ang=b.dataset.a;draw()}};
$("mode").onclick=e=>{const b=e.target.closest("button");if(b){mode=+b.dataset.m;draw()}};
$("base").onchange=e=>{base=+e.target.value;draw()};
const mv=e=>{const r=$("pic").getBoundingClientRect();cut=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));draw()};
$("pic").onpointerdown=e=>{if(mode!=2)return;$("pic").setPointerCapture(e.pointerId);mv(e);$("pic").onpointermove=mv};
$("pic").onpointerup=$("pic").onpointercancel=()=>{$("pic").onpointermove=null};
addEventListener("keydown",e=>{if( /INPUT|SELECT/.test(e.target.tagName)||$("dlg").open)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){stop();cur=Math.max(0,Math.min(L(),cur+d));draw()}});


function chart(){
 const s=$("g"),w=s.clientWidth;if(!w)return;const h=320,l=34,r=96,X=n=>l+(n-8)/20*(w-l-r),Y=v=>18+(97-v)/37*(h-54);
 let o="";for(const v of [60,70,80,90])o+=`<line x1="${l}" x2="${w-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#EFE3DB"/><text x="0" y="${Y(v)+5}">${v}</text>`;
 for(const n of w<560?[8,14,21,27]:[8,10,12,14,16,18,20,22,24,27])o+=`<text x="${X(n)}" y="${h-6}" text-anchor="middle">${n==27?"完成":n+"周"}</text>`;
 for(const k in N){const q=Object.entries(P).filter(a=>a[1][k]).map(a=>[+a[0],a[1][k]]);
  o+=`<polyline fill="none" stroke="${N[k][1]}" stroke-width="3" points="${q.map(a=>X(a[0])+","+Y(a[1])).join(" ")}"/>`+q.map(a=>`<circle cx="${X(a[0])}" cy="${Y(a[1])}" r="5" fill="${N[k][1]}"><title>${N[k][0]} ${a[0]==28?"最終調整":a[0]==27?"完成版":a[0]+"周目"} ${a[1]}点</title></circle>`).join("");
  const z=q[q.length-1];o+=k=="C"?`<text x="${X(z[0])+11}" y="${Y(z[1])+5}" style="fill:${N[k][1]};font-weight:700">Claude ${z[1]}</text>`:`<text x="${X(z[0])+6}" y="${Y(z[1])+24}" text-anchor="middle" style="fill:${N[k][1]};font-weight:700">${N[k][0]} ${z[1]}</text>`}
 s.setAttribute("viewBox",`0 0 ${w} ${h}`);s.innerHTML=o}
function chart2(){
 const s=$("g2"),w=s.clientWidth||900,h=330,l=34,r=30,X=n=>l+(n-2)/17*(w-l-r),Y=v=>26+(95-v)/38*(h-70);let o="";
 for(const v of [60,70,80,90])o+=`<line x1="${l}" x2="${w-r+14}" y1="${Y(v)}" y2="${Y(v)}" stroke="#D5E6F3"/><text x="0" y="${Y(v)+5}">${v}</text>`;
 for(const n of w<640?[2,8,13,19]:[2,4,7,10,13,17,19])o+=`<text x="${X(n)}" y="${h-6}" text-anchor="${n==2?"start":n==19?"end":"middle"}">${NV[n][0]}</text>`;
 const ln=(P,c)=>{const q=Object.entries(P).map(a=>[+a[0],a[1]]).sort((a,b)=>a[0]-b[0]);return `<polyline fill="none" stroke="${c}" stroke-width="3" points="${q.map(a=>X(a[0])+","+Y(a[1])).join(" ")}"/>`+q.map(a=>`<circle cx="${X(a[0])}" cy="${Y(a[1])}" r="5" fill="${c}"><title>${NV[Math.floor(a[0])][0]} ${a[1]}点</title></circle>`).join("")};
 o+=`<line x1="${X(7)}" y1="${Y(81)}" x2="${X(8)}" y2="${Y(75)}" stroke="#8A93A3" stroke-width="2" stroke-dasharray="4 4"/>`+ln(P1,"#6F8FB8")+ln(P2,"#3A3488");
 const T=(x,y,t,c,a)=>`<text x="${x}" y="${y}" text-anchor="${a||"start"}" style="fill:${c};font-weight:700">${t}</text>`;
 o+=T(X(7),Y(81)-14,"81","#4B6C97","middle")+T(X(8)+10,Y(75)+20,"物差しを変えて75","#3A3488")+T(X(18),Y(94)-12,"94","#3A3488","middle")+T(X(18.4),Y(88)+22,"全身で見て88","#3A3488","middle")+T(X(2)+12,Y(60)+4,"最初の物差し","#4B6C97");
 s.setAttribute("viewBox",`0 0 ${w} ${h}`);s.innerHTML=o}

new ResizeObserver(chart).observe($("g"));new ResizeObserver(chart2).observe($("g2"));
const done={};function extra(k){if(done[k])return;done[k]=1;
 if(k=="cl"){$("pipe").src=U("pipe");
$("pairs").innerHTML=[["full","全身","一番最初に渡した正面絵。色と飾りの位置は、ここから数字で拾っている。"],["face","顔","17周目から使った見本。目の角度、前髪の分け目、花の形をここに寄せた。"],["prof","横顔","鼻先から顎までの線と、耳の前に落ちる細い毛を合わせた。"],["hair","後ろ髪","毛先の不ぞろいと、真ん中が一番長い輪郭。24周目で、巻きが資料に近づいた。"],["boot","ブーツ","つま先の切り替え、縫い目、積み革のヒール。裾に隠れて見えない蝶結びまで作ってある。"],["read","読書","本の持ち方の見本。3Dでは、右手をページの端に添える形に変えた。"]].map(v=>`<figure class="paper"><div><img src="${U("p_"+v[0]+0)}" alt="${v[1]}の設定資料"><img src="${U("p_"+v[0]+1)}" alt="${v[1]}の3D"></div><figcaption><b>${v[1]}</b>${v[2]}</figcaption></figure>`).join("");
}
 if(k=="og")$("opairs").innerHTML=[["f","正面","裾の広がり、腰の花とリボン、左右で違う布の重なり。"],["s","横","前は薄く、後ろへ長く流れる。腰の花は、見本より前に付いている。"],["b","後ろ","黒い帯と橙の布。髪を分けて、腕が見えるようにした。"],["c","顔 正面","静かな真顔。眉を寄せた顔は「厳格」のボタンに移した。"],["d","顔 左斜め","髪飾りの花、蝶結びのリボン、房、耳とイヤリング。"],["r","顔 右斜め","こちら側は、耳が髪で隠れる。"]].map(v=>`<figure class="paper"><div><img src="${U("o_"+v[0]+0)}" alt="${v[1]}の見本の絵"><img src="${U("o_"+v[0]+1)}" alt="${v[1]}の3D"></div><figcaption><b>${v[1]}</b>${v[2]}</figcaption></figure>`).join("");
 if(k=="gp")$("dra").innerHTML=["魔法陣を出す","小龍が生まれる","手元で飛ぶ","頭の後ろを回る","反対の手に来る","頬ずりをする","光になって消える"].map((t,i)=>`<figure><img src="${U("s"+i)}" alt="${t}"><figcaption>${t}</figcaption></figure>`).join("");
 if(k=="ne"){for(const e of document.querySelectorAll("img[data-i]"))e.src=U(e.dataset.i);
$("npairs").innerHTML=[["r_F","q_F","顔","目、眉、牙、交差する前髪。いちばん近い所。"],["r_f","v24f","正面","巻き髪の広がり、重なった袖、丈の違うスカート。"],["r_s","v24s","横","左の横顔は、口も目も見える。尻尾の曲がり方は違う。"],["r_b","v24b","後ろ","三つ編みと、何段にも重なる毛先の巻き。"]].map(v=>`<figure class="paper"><div><img src="${U(v[0])}" alt="${v[2]}の基準"><img src="${U(v[1])}" alt="${v[2]}の完成版"></div><figcaption><b>${v[2]}</b>${v[3]}</figcaption></figure>`).join("");
$("cat").innerHTML=["星を呼ぶ","星が逃げる","かがむ","跳ぶ","両手で受ける","胸の前で包む","星がはじける"].map((t,i)=>`<img src="${U("c"+i)}" alt="${t}">`).join("");

}}
const AS={ge00:"v0",ge02:"v9",ge24:"v24"};
async function code(k){const b=Uint8Array.from(atob(SRC[k]),c=>c.charCodeAt(0));return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text()}
let three="";
async function frame(box,k0,bare){const k=AS[k0]||k0,w=who_(k);if(!SRC[k])await need("c-"+w);let h=await code(k);
 if(w=="ne"){three=three||await code("three");h=h.replace(new RegExp('<script src="[^"]*three\\.min\\.js"><\\/script>'),()=>"<script>"+three+"<\/script>");if(bare)h=h.replace("</head>",()=>"<style>body *{visibility:hidden}canvas{visibility:visible!important}</style></head>")}
 else if(bare)h=h.replace("location.hash.slice(1)",'"ui=0&yaw=0&pitch=0.03&dist=4.3"').replace("</head>","<style>body>header,aside,nav{visibility:hidden!important}</style></head>");
 const f=document.createElement("iframe");f.title="3D";const p=new Promise(r=>f.addEventListener("load",r,{once:true}));f.srcdoc=h;box.replaceChildren(f);await p;return f}
let fr=[],turn=0;
const lab=s=>{const e=document.createElement("span");e.className="tag";const k=$(s).value;e.textContent=S[who_(k)].l+" "+$(s).selectedOptions[0].textContent;return e};
async function still(){const t=++turn;fr=[];$("ov").style.display="none";$("go").textContent="2体を動かす";$("go").disabled=false;poses();
 for(const [c,s] of [["ca","la"],["cb","lb"]]){const k=$(s).value;try{if(!IM[pic(k,"f")])await need("base");if(!IM[pic(k,"f")])await need(who_(k))}catch(e){continue}if(t!=turn)return;const m=new Image;m.alt=$(s).selectedOptions[0].textContent;m.src=U(pic(k,"f"));$(c).style.background=/^cl/.test(k)?"#F7E9DC":"#F1EFFB";$(c).replaceChildren(m,lab(s))}}
const PO=[["idle","待機"],["wave","手を振る"],["surprise","驚く"],["bow","お辞儀"],["create","創作"],["check","確認中"],["read","読書"]];
const pb=(f,p)=>{const d=f.contentDocument;return d?.querySelector(`[data-pose=${p}]`)||(d&&!d.querySelector("[data-pose]")&&[...d.querySelectorAll("button")].find(b=>(b.getAttribute("aria-label")||b.textContent).trim()==PO.find(q=>q[0]==p)[1]))||null};
function poses(){$("pose").innerHTML=PO.map(p=>`<button data-p="${p[0]}" ${fr.some(f=>pb(f,p[0]))?"":"disabled"}>${p[1]}</button>`).join("")}
$("la").onchange=$("lb").onchange=still;
$("go").onclick=async()=>{if(fr.length)return still();const t=++turn;$("go").disabled=true;$("say").textContent="読み込み中。はじめは数秒かかる。";
 try{const q=[];for(const [c,s] of [["ca","la"],["cb","lb"]]){q.push(await frame($(c),$(s).value,1));if(t!=turn)return;$(c).append(lab(s))}fr=q;$("ov").style.display="block";$("go").textContent="写真に戻す";$("say").textContent="ポーズは、その動きを持っている版だけが動く。「創作」は、猫耳なら星、龍エルフなら小さな龍。"}
 catch(e){still();$("say").textContent="3Dを読み込めなかった。ネットにつながっているか確かめて、もう一度押してほしい。"}$("go").disabled=false;poses()};
$("pose").onclick=e=>{const p=e.target.dataset?.p;if(p)fr.forEach(f=>pb(f,p)?.click())};
const send=(t,x,b)=>fr.forEach(f=>{const w=f.contentWindow,c=w?.document.querySelector("canvas");if(!c)return;c.setPointerCapture=c.releasePointerCapture=()=>{};c.dispatchEvent(new w.PointerEvent(t,{clientX:x,clientY:200,pointerId:1,button:0,buttons:b,isPrimary:true,bubbles:true,pointerType:"mouse"}))});
let dn=0;$("ov").onpointerdown=e=>{dn=1;$("ov").setPointerCapture(e.pointerId);send("pointerdown",e.clientX,1)};
$("ov").onpointermove=e=>{if(dn)send("pointermove",e.clientX,1)};$("ov").onpointerup=$("ov").onpointercancel=e=>{if(dn)send("pointerup",e.clientX,0);dn=0};


const T=[["GPT ― 龍エルフ","翼と尻尾まで持つ、見せ場の多い子。正面の華やかさは3体で一番。",[["gp00","初稿"],["gq19","最新版 V6.3"]],"gpt"],["Claude ― 司書","読書中につつくと反応する。演技で見せる子。",[["cl00","初稿"],["cl29","前の完成版"],["cl40","原作版"]],"claude"],["Gemini ― 猫耳","色づかいが一番華やか。Geminiが作り始め、最後はClaudeが一人で仕上げた。",[["ge00","初稿"],["ge02","Geminiだけの最後の版"],["ge24","完成版"]],"gemini"]];
let a2="f";function tri(){$("ang2").innerHTML=A.slice(0,5).map(a=>`<button data-a="${a[0]}" aria-pressed="${a[0]==a2}">${a[1]}</button>`).join("");
 $("three").innerHTML=T.map(t=>`<section class="ai paper"><h3>${t[0]}</h3><p>${t[1]}</p><div class="pair" style="grid-template-columns:repeat(${t[2].length+1},minmax(0,1fr))"><button data-z="ref_${t[3]}0" data-t="${t[0]} 設定画"><img src="${U("ref_"+t[3]+"0")}" alt="" style="object-fit:contain;background:#fff"><b>設定画</b></button>${t[2].map(v=>`<button data-k="${v[0]}" data-t="${t[0]} ${v[1]}"><img src="${U(v[0]+a2)}" alt=""><b>${v[1]}</b></button>`).join("")}</div></section>`).join("")}
$("ang2").onclick=e=>{const b=e.target.closest("button");if(b){a2=b.dataset.a;tri()}};
const open_=e=>{const b=e.target.closest("button");if(!b)return;$("dt").textContent=b.dataset.t;$("dlg").showModal();if(b.dataset.z){const d=document.createElement("div");d.className="big";d.innerHTML=`<img src="${U(b.dataset.z)}" alt="">`;$("df").replaceChildren(d)}else{$("df").textContent="読み込み中";frame($("df"),b.dataset.k).catch(()=>{$("df").textContent="3Dを読み込めなかった。"})}};
$("three").onclick=$("refs").onclick=open_;
$("dx").onclick=()=>$("dlg").close();$("dlg").onclose=()=>$("df").replaceChildren();
need("base").then(()=>{tri();
$("refs").innerHTML=`<section class="ref paper"><h3>司書 原作版の見本</h3><p>三面図を1枚の正解に決め、足りない向きと飾りの細部は、それを元にGeminiで描き足した。右端の腰の飾りは、位置が間違っているので形だけ参考にした。</p><div class="sheets wide">${["三面図","斜め4方向","飾りと柄"].map((t,i)=>`<button data-z="ref_og${i}" data-t="司書 原作版の見本 ${t}"><img src="${U("ref_og"+i)}" alt="司書 原作版の見本 ${t}"></button>`).join("")}</div></section>`+[["claude","司書の設定資料","追加設定資料は、Claudeが欲しい内容を伝えてGPTが描いた。このほかに、Geminiが描いた細かい資料が70枚以上ある。顔は途中で見本を描き直し、正面、45度、真横をそろえた。司書のタブの比較は、全身のほかはそこから取った。"],["gpt","龍エルフの設定資料","GPTが自分で描いた。あとから、これを元にGeminiで約70枚の細かい資料に増やす方法も試した。"],["gemini","猫耳の設定資料","追加設定資料は、Geminiが絵柄を合わせて自分で描いた。"]].map(v=>`<section class="ref paper"><h3>${v[1]}</h3><p>${v[2]}</p><div class="sheets">${["正面絵","設定資料集","追加設定資料集"].map((t,i)=>`<button data-z="ref_${v[0]}${i}" data-t="${v[1]} ${t}"><img src="${U("ref_"+v[0]+i)}" alt="${v[1]} ${t}"></button>`).join("")}</div></section>`).join("");
});
const h0=()=>{const k=location.hash.slice(1);return S[k]?k:"og"};addEventListener("hashchange",()=>{if(h0()!=who)pick(h0())});pick(h0());
}
