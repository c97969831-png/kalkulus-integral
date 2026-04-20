let imgWidth = 0;
let imgHeight = 0;
let ready = false;

// upload gambar
document.getElementById("imageInput").addEventListener("change", function(e){
    let file = e.target.files[0];
    if(!file) return;

    let reader = new FileReader();

    reader.onload = function(event){
        let preview = document.getElementById("preview");
        preview.src = event.target.result;
        preview.style.display = "block";

        let img = new Image();
        img.onload = function(){
            imgWidth = img.width;
            imgHeight = img.height;
            ready = true;
        };
        img.src = event.target.result;
    };

    reader.readAsDataURL(file);
});

// scroll
function scrollToApp(){
    document.querySelector(".container").scrollIntoView({
        behavior:"smooth"
    });
}

// analisis
function analyze(){

    if(!ready){
        alert("Upload gambar dulu!");
        return;
    }

    let ratio = imgWidth / imgHeight;

    let canvas = document.getElementById("graph");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0,0,canvas.width,canvas.height);

    let points = [];
    let a;

    // parameter kurva
    if(ratio < 1.2) a = 0.004;
    else if(ratio < 1.6) a = 0.002;
    else a = 0.001;

    // gambar kurva
    ctx.beginPath();
    for(let x=0;x<=500;x++){
        let y = a*(x-250)*(x-250)+60;
        points.push({x,y});

        if(x===0) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
    }

    ctx.strokeStyle = "#4e342e";
    ctx.lineWidth = 2;
    ctx.stroke();

    // hitung panjang kurva (integral numerik)
    let length = 0;
    for(let i=0;i<points.length-1;i++){
        let dx = points[i+1].x - points[i].x;
        let dy = points[i+1].y - points[i].y;
        length += Math.sqrt(dx*dx + dy*dy);
    }

    length = (length/120).toFixed(2);

    // 🔥 BERDASARKAN THE LASH SPA
    let eyeType, lash, desc;

    if(ratio < 1.2){
        eyeType = "Round Eyes";
        lash = "Cat Eye Style";
        desc = "untuk memberikan efek memanjang sehingga mata terlihat lebih proporsional dan tidak terlalu bulat.";
    }
    else if(ratio < 1.5){
        eyeType = "Almond Eyes";
        lash = "Semua style cocok (Cat / Doll / Open)";
        desc = "Bentuk mata ideal dan fleksibel. karena bentuk mata ini fleksibel, jadi dapat menyesuaikan dengan berbagai gaya sesuai kebutuhan tampilan.";
    }
    else if(ratio < 1.8){
        eyeType = "Hooded Eyes";
        lash = "Open Eye Style";
        desc = "dengan tujuan membuka area mata agar terlihat lebih besar dan lebih jelas..";
    }
    else if (ratio < 1.8){
        eyeType = "Downturned Eyes";
        lash = "Cat Eye (Lifting)";
        desc = "memberikan kesan terangkat sehingga mata terlihat lebih segar dan tidak terlihat turun.";
    }
    else{
        eyeType = "Monolid";
        lash = "doll eye/cat eye"
        desc = "memberikan dimensi serta volume agar mata terlihat lebih hidup dan terdefinisi.";
    }

    // output
    document.getElementById("result").innerHTML =
    document.getElementById("result").innerHTML =
"📏 Panjang Lengkungan: <b>"+length+"</b><br>" +
"📐 Rasio Mata: "+ratio.toFixed(2)+"<br><br>" +
"👁️ Tipe Mata: <b>"+eyeType+"</b><br>" +
"💄 Rekomendasi: <b>"+lash+"</b><br><br>" +
"📝 "+desc;
       
}