let userPoint = 0;
let computerPoint = 0;
let userNaemff = "";

const magyarAbece = [
    "a", "á", "b", "c", "d", "e", "é",
    "f", "g", "h", "i", "í", "j", "k", "l",
    "m", "n", "o", "ó", "ö", "ő", "p", "q", "r",
    "s", "t", "u", "ú", "ü", "ű", "v", "w",
    "x", "y", "z"
];

let userIndexNow = 0;
let alapUsers = [
    { email: 'superadmin@admin.hu', neve: 'superadmin', nyeresSzam: 0 }
];





function logout() {
    resi();

    document.getElementById("tunes").style.display = "none";
    document.getElementById("nyertBlock").style.display = "none"

    document.getElementById("tePont").innerHTML = userPoint
    document.getElementById("gepPont").innerHTML = computerPoint

    document.getElementById("urlapBox").style.display = "flex";
    document.getElementById("hiba").innerHTML = "";

    document.getElementById("emailIp").value = "";
    document.getElementById("userIp").value = "";

    document.getElementById("logutBt").style.display = "none";

}


function log() {
    console.log("========")
    for (let i = 0; alapUsers.length > i; i++) {
        console.log(`${alapUsers[i].email} | ${alapUsers[i].neve} | ${alapUsers[i].nyeresSzam}`)
    }
    console.log("========")
}

function login() {


    let email = document.getElementById("emailIp").value
    let userName = document.getElementById("userIp").value


    for (let i = 0; alapUsers.length > i; i++) {
        if (email == alapUsers[i].email && userName == alapUsers[i].neve) {
            document.getElementById("urlapBox").style.display = "none"
            document.getElementById("tunes").style.display = "block";
            document.getElementById("userNameh1").innerHTML = `Szia ${userName}!`
            userNaemff = userName;
            userIndexNow = i;
            document.getElementById("logutBt").style.display = "block";
        } else {


            document.getElementById("hiba").innerHTML = "Nincs ilyen felhasználó!"
        }
    }

}

function check() {
    try {

        document.getElementById("hiba").style.color = "Red";
        let hibaUzenet = "";
        let emailhejes = false;
        let email = document.getElementById("emailIp").value
        let userName = document.getElementById("userIp").value

        let vanKukac = false;
        let vanPont = false;
        let voltEkukac = false;
        let elobb = false;
        let magyarAbeceBetu = false;

        for (let i = 0; email.length > i; i++) {

            if (email[i] == "@") {
                vanKukac = true;
                voltEkukac = true
            }
            if (email[i] == ".") {
                vanPont = true;
                if (voltEkukac) {
                    elobb = true;
                }
            }
        }
        if (!vanKukac && !vanPont) {
            hibaUzenet += "Ez nem egy email!<br>"

        }
        if (!elobb) {
            hibaUzenet += "Nem jó az email sorend!<br>"
        }

        if (userName.length < 8) {
            hibaUzenet += "Minimum 8 karakternek kell lenie a felhasználónévnek!<br>"
          
        }

        for (let g = 0; userName.length > g; g++) {
            if (!magyarAbece.includes(userName[g].toLowerCase())) {
                magyarAbeceBetu = true;
            }
        }
        if (magyarAbeceBetu) {
            hibaUzenet += "Csak betűk szereplehetnek a felhasználónévben!<br>"
        }
        for (let i = 0; alapUsers.length > i; i++) {
            if (email == alapUsers[i].email) {
                hibaUzenet += "Ez a email már használva van!<br>"
            }
            if (userName == alapUsers[i].neve) {
                hibaUzenet += "Ez a felhasználónév már foglat!<br>"
            }
        }


        if (hibaUzenet == "") {
            hibaUzenet = "";
            hibaUzenet = "Sikeres Regisztrácíó!";
            document.getElementById("hiba").style.color = "Green";
            alapUsers.push({ email: `${email}`, neve: `${userName}`, nyeresSzam: 0 })
            console.log("siker")
        }
        throw new Error( hibaUzenet);
    } catch (error) {
        document.getElementById("hiba").innerHTML = error.message;
    }
}


function resi() {
    userPoint = 0;
    computerPoint = 0;

    document.getElementById("koImg").style.borderWidth = "0px"
    document.getElementById("papirImg").style.borderWidth = "0px"
    document.getElementById("olloImg").style.borderWidth = "0px"

    document.getElementById("tunes").style.display = "block";
    document.getElementById("nyertBlock").style.display = "none"

    document.getElementById("tePont").innerHTML = userPoint
    document.getElementById("gepPont").innerHTML = computerPoint

    document.getElementById("nyertes").innerHTML = "----"
    document.getElementById("nyertes").style.color = "Green";
}


function play(playerChoice) {

    let valszatsok = ["ko", "papir", "ollo"]
    let random = Math.floor(Math.random() * 3);

    let computerChoice = valszatsok[random]

    //Gép Kép Kirakása
    if (computerChoice == "ko") {
        document.getElementById("gepKep").src = "img/ko.png"
    } else if (computerChoice == "papir") {
        document.getElementById("gepKep").src = "img/papir.png"
    } else if (computerChoice == "ollo") {
        document.getElementById("gepKep").src = "img/ollo.png"
    }


    //logika
    document.getElementById("nyertes").style.color = "#00ffc8";
    if (playerChoice == "ko" && computerChoice == "ollo" || playerChoice == "papir" && computerChoice == "ko" || playerChoice == "ollo" && computerChoice == "papir") {
        userPoint++;
        document.getElementById("nyertes").innerHTML = `${userNaemff} nyert`
    } else if (playerChoice == computerChoice) {
        document.getElementById("nyertes").innerHTML = "Döntetlen"
        document.getElementById("nyertes").style.color = "Orange";
    } else {
        computerPoint++;
        document.getElementById("nyertes").innerHTML = "Gép Nyert"
        document.getElementById("nyertes").style.color = "Red";
    }


    //Player Piros Kerítés
    document.getElementById("koImg").style.borderWidth = "0px"
    document.getElementById("papirImg").style.borderWidth = "0px"
    document.getElementById("olloImg").style.borderWidth = "0px"
    if (playerChoice == "ko") {
        document.getElementById("koImg").style.borderWidth = "3px"

    } else if (playerChoice == "papir") {
        document.getElementById("papirImg").style.borderWidth = "3px"

    } else if (playerChoice == "ollo") {
        document.getElementById("olloImg").style.borderWidth = "3px"

    }


    if (userPoint >= 10 || computerPoint >= 10) {
        document.getElementById("tunes").style.display = "none";
        document.getElementById("nyertBlock").style.display = "flex"
        document.getElementById("tePontEnd").innerHTML = userPoint
        document.getElementById("gepPontEnd").innerHTML = computerPoint
        if (userPoint >= 10) {
            document.getElementById("nyertesSpan").innerHTML = `${userNaemff}`
            alapUsers[userIndexNow].nyeresSzam++;
            document.getElementById("userNyeresSzam").innerHTML = `${alapUsers[userIndexNow].nyeresSzam}`
        }
        if (computerPoint >= 10) {
            document.getElementById("nyertesSpan").innerHTML = "A gép"
        }
    }

    //Pont ki rakása
    document.getElementById("tePont").innerHTML = userPoint
    document.getElementById("gepPont").innerHTML = computerPoint

}   
