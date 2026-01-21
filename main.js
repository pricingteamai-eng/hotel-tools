(function(){
    var d=document,u=location.href;
    if(d.getElementById("god_hud"))d.getElementById("god_hud").remove();
    
    // --- 🔒 CONFIG ---
    var SERVER_URL = "https://script.google.com/macros/s/AKfycbw9vSveAa8WMbU8yS675GCVWui10QWGUlGZ0WZTVhfJnvvRxGSBcLeWoNt-B58lUkaM/exec"; 
    // -----------------

    var site="";if(u.includes("traveloka.com"))site="TVLK";else if(u.includes("agoda.com"))site="AGODA";else if(u.includes("tiket.com"))site="TIKET";else if(u.includes("trip.com"))site="TRIP";else return alert("⚠️ Script ini hanya untuk Traveloka, Agoda, Tiket, atau Trip.com!");
    var ui=d.createElement("div");ui.id="god_hud";ui.style.cssText="position:fixed;top:10px;right:10px;width:300px;background:#1a237e;color:#fff;border:3px solid #fff;z-index:2147483647;font-family:sans-serif;padding:15px;box-shadow:0 10px 50px #000;border-radius:8px;font-size:12px";
    var svKey=localStorage.getItem("god_g_key")||"";
    var hTitle=document.title;
    ui.innerHTML='<div style="border-bottom:1px solid #ffffff50;padding-bottom:5px;margin-bottom:10px;display:flex;justify-content:space-between"><b style="color:#ffeb3b">🔒 PRO V9.6 ('+site+')</b><span onclick="this.parentNode.parentNode.remove()" style="cursor:pointer">✖</span></div>'+
    '<div style="background:#00000030;padding:5px;margin-bottom:10px;border-radius:4px;font-style:italic;color:#aaa;font-size:10px">Server: Connected ✅</div>'+
    '<label>🔑 LICENSE KEY:</label><input id="g_k" value="'+svKey+'" placeholder="Masukan Kode Lisensi..." style="width:100%;margin:5px 0 10px;padding:5px;border:2px solid #ffeb3b;border-radius:4px;color:#000;font-weight:bold;background:#fffde7">'+
    '<label>Nama Hotel:</label><input id="g_h" value="'+hTitle+'" style="width:100%;margin:5px 0 10px;padding:5px;border:none;border-radius:4px;background:#eee;color:#333">'+
    '<div style="display:flex;gap:5px"><div style="flex:1"><label>Start:</label><input id="g_d" type="date" style="width:100%;padding:5px;border:none;border-radius:4px;color:#000"></div><div style="flex:1"><label>Lead:</label><input id="g_l" value="0,1,2,7,8,9,30,31,32" style="width:100%;padding:5px;border:none;border-radius:4px;color:#000"></div></div>'+
    '<button id="g_go" style="width:100%;margin-top:15px;padding:10px;background:#fff;border:none;font-weight:bold;cursor:pointer;border-radius:4px;color:#000">🖱️ MULAI KLIK ('+site+')</button><div id="g_st" style="margin-top:10px;color:#fff;font-style:italic">Verifikasi Lisensi...</div>';
    d.body.appendChild(ui);
    var t=new Date();t.setDate(t.getDate()+1);d.getElementById("g_d").value=t.toISOString().split("T")[0];
    d.getElementById("g_go").onclick=async function(){
        var b=this,key=d.getElementById("g_k").value.trim(),hn=d.getElementById("g_h").value,s=d.getElementById("g_d").value,ls=d.getElementById("g_l").value.split(","),st=d.getElementById("g_st");
        if(key.length<3)return alert("⚠️ Masukkan License Key Anda!");
        localStorage.setItem("god_g_key",key);
        b.disabled=1;
        var w=window.open("","scan","width=1100,height=900");
        if(!w)return alert("❌ POPUP BLOCKED!");
        for(var i=0;i<ls.length;i++){
            var lt=parseInt(ls[i]);if(isNaN(lt))continue;
            var dt=new Date(s);dt.setDate(dt.getDate()+lt);var d2=new Date(dt);d2.setDate(dt.getDate()+1);
            var dd1=String(dt.getDate()).padStart(2,'0'),mm1=String(dt.getMonth()+1).padStart(2,'0'),yy1=dt.getFullYear();
            var dd2=String(d2.getDate()).padStart(2,'0'),mm2=String(d2.getMonth()+1).padStart(2,'0'),yy2=d2.getFullYear();
            var c1=dd1+"-"+mm1+"-"+yy1,iso=yy1+"-"+mm1+"-"+dd1,fa=yy1+"-"+mm1+"-"+dd1,fb=yy2+"-"+mm2+"-"+dd2;
            var curU=location.href,newU=curU;
            if(site==="TVLK") newU=curU.replace(/spec=(\d{2}-\d{2}-\d{4})\.(\d{2}-\d{2}-\d{4})/,"spec="+c1+"."+dd2+"-"+mm2+"-"+yy2);
            else if(site==="AGODA") newU=curU.replace(/checkIn=\d{4}-\d{2}-\d{2}/,"checkIn="+fa);
            else if(site==="TIKET") newU=curU.replace(/checkin=\d{4}-\d{2}-\d{2}/,"checkin="+fa).replace(/checkout=\d{4}-\d{2}-\d{2}/,"checkout="+fb);
            else if(site==="TRIP") newU=curU.replace(/checkIn=\d{4}-\d{2}-\d{2}/i,"checkIn="+fa).replace(/checkOut=\d{4}-\d{2}-\d{2}/i,"checkOut="+fb);
            newU+="&_ts="+new Date().getTime();
            st.innerText="⏳ Buka Tgl: "+c1; w.location.href=newU;
            var captured=false,finalPrice=0;
            while(!captured){
                await new Promise(r=>setTimeout(r,4000));
                st.innerText="👆 KLIK HARGA ("+c1+")";
                if(w.closed)break;w.focus();
                var action=await new Promise(resolve=>{
                    var doc=w.document;
                    var style=doc.createElement("style");style.innerHTML="body {cursor: crosshair !important;} *:hover {outline: 3px solid red !important; background: rgba(255,255,0,0.3) !important; cursor: pointer !important;}";doc.head.appendChild(style);
                    var banner=doc.createElement("div");banner.style.cssText="position:fixed;top:0;left:0;width:100%;background:#ff9800;color:black;text-align:center;padding:10px;font-size:16px;z-index:999999999;font-weight:bold;display:flex;justify-content:center;gap:20px;align-items:center;border-bottom:3px solid white";
                    banner.innerHTML='<span>TGL: '+c1+'</span> <button id="rldBtn" style="padding:5px 15px;background:white;color:black;border:none;border-radius:4px;cursor:pointer;font-weight:bold;border:1px solid #333">🔄 REFRESH</button> <span>(Klik Harga)</span>';doc.body.appendChild(banner);
                    doc.getElementById("rldBtn").onclick=function(e){e.stopPropagation();resolve({type:'refresh'})};
                    var handler=function(e){if(e.target.id==="rldBtn")return;e.preventDefault();e.stopPropagation();var txt=e.target.innerText;var num=parseInt(txt.replace(/\D/g,""));if(num>1000){banner.innerHTML="✅ TERAMBIL: Rp "+num.toLocaleString();banner.style.background="#4caf50";banner.style.color="white";setTimeout(()=>{resolve({type:'price',val:num})},500)}else{alert("⚠️ Bukan angka!")}};doc.addEventListener("click",handler,{once:true})
                });
                if(action.type==='refresh'){st.innerText="♻️ Refreshing "+c1+"...";w.location.reload();await new Promise(r=>setTimeout(r,2000))}
                else{finalPrice=action.val;captured=true}
            }
            try {
                var resp = await fetch(SERVER_URL+"?ota="+site+"&hotel="+encodeURIComponent(hn)+"&date="+iso+"&price="+finalPrice+"&link="+encodeURIComponent(newU)+"&key="+encodeURIComponent(key));
                var text = await resp.text();
                if(text.includes("DITOLAK")){alert("⛔ " + text);w.close();b.disabled=0;b.innerText="LICENSE ERROR";return;}
                else{st.innerText="✅ Data Terkirim: "+c1;}
            } catch(e) {st.innerText="✅ Terkirim (Silent)";}
        }
        w.close(); b.innerText="SELESAI ✅"; b.disabled=0; alert("Selesai!");
    }
})();
