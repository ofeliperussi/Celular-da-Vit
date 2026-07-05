// =========================
// ESTADO DO PIN
// =========================

let pin = "";

// =========================
// RELÓGIO
// =========================

function updateClock(){
    const now = new Date();

    let h = now.getHours().toString().padStart(2,"0");
    let m = now.getMinutes().toString().padStart(2,"0");

    document.getElementById("hora").innerText = `${h}:${m}`;
    document.getElementById("clockText").innerText = `${h}:${m}`;
}

setInterval(updateClock,1000);
updateClock();

// =========================
// PIN SYSTEM
// =========================

function addNumber(num){

    if(pin.length < 4){
        pin += num;
        updateDots();
    }

}

function clearPin(){
    pin = "";
    updateDots();
}

function updateDots(){

    let dots = document.querySelectorAll("#pinDots span");

    dots.forEach((d,i)=>{
        d.style.background = i < pin.length ? "white" : "transparent";
    });

}

function unlock(){

    if(pin === "1111"){
        goHome();
    } else {
        pin = "";
        updateDots();
        alert("Senha incorreta");
    }

}

// =========================
// NAVEGAÇÃO PRINCIPAL
// =========================

function show(id){

    document.querySelectorAll(".screen")
    .forEach(s => s.classList.remove("active"));

    document.getElementById(id).classList.add("active");

}

// HOME
function goHome(){
    show("homeScreen");
}

// LOCK
function goLock(){
    show("lockScreen");
}

// =========================
// APPS
// =========================

function openMessages(){
    show("messagesScreen");
}

function openPhotos(){
    show("photosScreen");
}

function openPhone(){
    show("phoneScreen");
}

function openContacts(){
    show("contactsScreen");
}

function openSettings(){
    show("settingsScreen");
}

// =========================
// CHAT SYSTEM
// =========================

const chats = {

    amor:[
        {type:"received",text:"Oi"},
        {type:"sent",text:"Oi amor"},
        {type:"received",text:"Precisamos conversar"}
    ],

    joel:[
        {type:"received",text:"Consegue entregar hoje?"},
        {type:"sent",text:"Consigo sim"}
    ],

    marilia:[
        {type:"received",text:"Vai estar aí amanhã?"},
        {type:"sent",text:"Sim"}
    ],

    jayne:[
        {type:"received",text:"Me liga depois"},
        {type:"sent",text:"Pode deixar"}
    ]

};

let currentChat = "";

// abrir chat
function openChat(name){

    currentChat = name;

    let title = "";

    if(name==="amor") title="Amor";
    if(name==="joel") title="Cliente Joel";
    if(name==="marilia") title="Marília";
    if(name==="jayne") title="Jayne";

    document.getElementById("chatTitle").innerText = title;

    let box = document.getElementById("chatMessages");

    box.innerHTML = "";

    chats[name].forEach(m=>{

        let div = document.createElement("div");
        div.classList.add("message");

        div.classList.add(
            m.type === "sent" ? "sent" : "received"
        );

        div.innerText = m.text;

        box.appendChild(div);

    });

    show("chatScreen");

}

// =========================
// FOTOS
// =========================

function openAlbum(){
    show("albumScreen");
}

function viewPhoto(src){
    document.getElementById("viewerImage").src = src;
    show("viewerScreen");
}

// =========================
// BACK DO ANDROID
// =========================

function historyBack(){

    let active = document.querySelector(".screen.active").id;

    switch(active){

        case "messagesScreen":
        case "photosScreen":
        case "phoneScreen":
        case "contactsScreen":
        case "settingsScreen":
            goHome();
            break;

        case "chatScreen":
            openMessages();
            break;

        case "albumScreen":
            openPhotos();
            break;

        case "viewerScreen":
            openAlbum();
            break;

        default:
            goLock();

    }

}