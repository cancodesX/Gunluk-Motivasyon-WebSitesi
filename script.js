const sozler = {
    motivation: [, "En yüce servet, gönül zenginliğidir.", "Başarı, azimle çalışmanın sonucudur.", "Hayallerine inan ve peşinden git.", "Zorluklar, büyümenin fırsatlarıdır.", "Kendine inan, her şey mümkün.", "Başarı, cesaretin ve kararlılığın ürünüdür."],
    alevilik: ["Bir olalım, iri olalım, diri olalım. – Pir Sultan Abdal", "Gerçek eren, gönül yıkan değil; gönül yapan kişidir.", "İlimden gidilmeyen yolun sonu karanlıktır. – Hacı Bektaş Veli", "Sevelim, sevilelim, dünya kimseye kalmaz. – Pir Sultan Abdal", "Dostluk, sevgi ve kardeşlik en büyük hazinedir. – Hacı Bektaş Veli", "Kendini bilen Rabbini bilir. – Hacı Bektaş Veli"],
    atasozu: ["Komşu komşunun külüne muhtaçtır.", "Ne ekersen, onu biçersin.", "Damlaya damlaya göl olur.", "Azıcık aşım kaygısız başım.", "Sakla samanı, gelir zamanı.", "Gülme komşuna, gelir başına."],
    hayat: ["Hayat kısa, kuşlar uçuyor.", "Sabır acıdır, meyvesi tatlıdır.", "Dünya fani, ahiret baki.", "Zaman her şeyin ilacıdır.", "Kendi ışığını yak, başkalarının ışığını söndürme.", "Hayat bir yolculuktur, keyfini çıkar."],
    egitim: ["Eğitim, geleceğin anahtarıdır.", "Bilgi güçtür, öğrenmek özgürlüktür.", "Okumak, düşünmenin başlangıcıdır.", "Eğitim, insanı insan yapan en önemli unsurdur.", "Her gün yeni bir şey öğrenmek, hayatı zenginleştirir.", "Eğitim, toplumların kalkınmasının temelidir."]
};

const sozKutusu = document.getElementById("sozKutusu");
const yeniSozBtn = document.getElementById("yeniSoz");
const kategoriSec = document.getElementById("kategoriSec");

let sonSoz = "";
let yaziyor = false;

function harfHarfYaz(text){
    yaziyor = true;
    sozKutusu.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
        sozKutusu.textContent += text[i];
        sozKutusu.style.animation = "harfHareketi 0.5s ease forwards";
        i++;
        if(i >= text.length) {
            clearInterval(interval);
            yaziyor = false;
        }
    }, 50);
}

function rastgeleSozGetir(){
    if(yaziyor) return; // yazı bitmeden engelle

    const secilenKategori = kategoriSec.value;
    const secilenSozler = sozler[secilenKategori];
    
    let yeniSoz;
    do {
        const rastgeleIndex = Math.floor(Math.random() * secilenSozler.length);
        yeniSoz = secilenSozler[rastgeleIndex];
    } while(yeniSoz === sonSoz && secilenSozler.length > 1);
    
    sonSoz = yeniSoz;
    
    sozKutusu.style.opacity = 0;
    sozKutusu.style.animation = "";

    setTimeout(() => {
        sozKutusu.style.opacity = 1;
        harfHarfYaz(yeniSoz);

    }, 200);
}

function patlamaEfekti(){
    yeniSozBtn.style.transform = "scale(1.2) rotate(5deg)";
    yeniSozBtn.style.boxShadow = "0 6px 25px rgba(255, 107, 107, 0.9)";
    setTimeout(() => {
        yeniSozBtn.style.transform = "";
        yeniSozBtn.style.boxShadow ="";
    }, 150);
}

yeniSozBtn.addEventListener("click", () => {
    rastgeleSozGetir();
    patlamaEfekti();
});

rastgeleSozGetir();
