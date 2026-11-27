console.log("It's alive");

// Definitie van de klasse Dier
class Dier {
    constructor(naam, soort, leeftijd) {
        this.naam = naam;
        this.soort = soort;
        this.leeftijd = leeftijd;
    }

    maak_geluid() {
        console.log(`${this.naam} maakt een geluid.`);
    }
}

// Definitie van de klasse Leeuw die overerft van Dier
class Leeuw extends Dier {
    constructor(naam, leeftijd, manenkleur) {
        super(naam, 'leeuw', leeftijd);
        this.manenkleur = manenkleur;
    }

    brul() {
        console.log(`${this.naam} brult als een leeuw!`);
    }
}

// Voorbeeldgebruik
const simba = new Leeuw('Simba', 3, 'goud');
console.log(simba);
simba.maak_geluid(); // Output: Simba maakt een geluid.
simba.brul(); // Output: Simba brult als een leeuw!

const lion = new Leeuw('lion', 10, 'geel');
console.log(lion);
lion.maak_geluid(); 
lion.brul(); 

class geit extends Dier {
    constructor(naam, leeftijd, vachtkleur) {
        super(naam, 'geit', leeftijd);
        this.vachtkleur = vachtkleur;
    }

    mekkert() {
        console.log(`${this.naam} de geit mekkert`);
    }
}

const asriel = new geit ("asriel",16,"wit")
console.log(asriel);
asriel.maak_geluid(); 
asriel.mekkert();



const lucifer = new geit ("lucifer",666,"zwart")
console.log(lucifer);
lucifer.maak_geluid(); 
lucifer.mekkert();

//click event geit maak geluid
//asriel
const imagesoundasriel = document.getElementById('imagegoat');
        const audioasriel = document.getElementById('audiogoat');

        imagesoundasriel.addEventListener('click', function() {
            audioasriel.play();
        });

//lucifer
const imagesoundlucifer = document.getElementById('imagegoat2');
        const audiolucifer = document.getElementById('audiogoat2');

        imagesoundlucifer.addEventListener('click', function() {
            audiolucifer.play();
        });
//simba
const imagesoundsimba = document.getElementById('simba');
        const audiosimba = document.getElementById('audiosimba');

        imagesoundsimba.addEventListener('click', function() {
            audiosimba.play();
        });
//lion
const imagesoundlion = document.getElementById('lion');
        const audiolion = document.getElementById('audiolion');

        imagesoundlion.addEventListener('click', function() {
            audiolion.play();
        });
// vanaf hier is de draw / hoken voor dieren
//lijktt veel op turtle pyhton
var hokleeuw = document.getElementById("dieren_tuin_omgeving");
var hokleeuwteken = hokleeuw.getContext("2d");
hokleeuwteken.beginPath();// het begin
hokleeuwteken.arc(300,300,150,0,2*Math.PI);// hier maakt die de coordantes
hokleeuwteken.stroke();
// hier zet die tekst in het hok
var tekstleeuwenhok = document.getElementById("dieren_tuin_omgeving");
var scrijfleeuwenhok = tekstleeuwenhok.getContext("2d");
scrijfleeuwenhok.font = "25px Arial";
scrijfleeuwenhok.fillText("het hok van de leeuwen",150,300); 

var hokgeit = document.getElementById("dieren_tuin_omgeving");
var hokgeitteken = hokgeit.getContext("2d");
hokgeitteken.beginPath();
hokgeitteken.arc(600,300,100,0,2*Math.PI);
hokgeitteken.stroke();

var tekstgeithok = document.getElementById("dieren_tuin_omgeving");
var scrijfgeithok = tekstgeithok.getContext("2d");
scrijfgeithok.font = "20px Arial";
scrijfgeithok.fillText("het hok van de geiten",500,300); 

// de geiten bewegen krijgen
const goatmove = document.getElementById('imagegoat');
    let x = Math.random() * (window.innerWidth - goatmove.clientWidth);
    let y = Math.random() * (window.innerHeight - goatmove.clientHeight);
    let speedX = 5 * (Math.random() - 0.5); // gaat met een random snell een x as op
    let speedY = 5 * (Math.random() - 0.5); // gaat met een random snell een y as op

    function moveImage() {
        x += speedX;
        y += speedY;

        // checkt of die de muur raakt en gaat de andere derectie op
        if (x <= 0 || x + goatmove.clientWidth >= window.innerWidth) {
            speedX = -speedX; //hier door gaat die in de omgekeerde derectie van 
        }
        if (y <= 0 || y + goatmove.clientHeight >= window.innerHeight) {
            speedY = -speedY; // Reverse direction in Y
        }

        goatmove.style.left = x + 'px';
        goatmove.style.top = y + 'px';

        requestAnimationFrame(moveImage);
    }

    moveImage();
//lucifer
const lucifermove = document.getElementById('imagegoat2');
let luciferx = Math.random() * (window.innerWidth - lucifermove.clientWidth);
let lucifery = Math.random() * (window.innerHeight - lucifermove.clientHeight);
let luciferspeedX = 8 * (Math.random() - 0.5); // gaat met een random snelheid een x-as op
let luciferspeedY = 8 * (Math.random() - 0.5); // gaat met een random snelheid een y-as op

function moveImagelucifer() {
    luciferx += luciferspeedX;
    lucifery += luciferspeedY;

    // checkt of die de muur raakt en gaat de andere richting op
    if (luciferx <= 0 || luciferx + lucifermove.clientWidth >= window.innerWidth) {
        luciferspeedX = -luciferspeedX; // gaat de andere x-as op
    }
    if (lucifery <= 0 || lucifery + lucifermove.clientHeight >= window.innerHeight) {
        luciferspeedY = -luciferspeedY; // gaat de andere y-as op
    }

    lucifermove.style.left = luciferx + '6px'; 
    lucifermove.style.top = lucifery + '6px'; 
    requestAnimationFrame(moveImagelucifer);
}

moveImagelucifer();

//simba
const simbamove = document.getElementById('simba');
    let simbax = Math.random() * (window.innerWidth - simbamove.clientWidth);
    let simbay = Math.random() * (window.innerHeight - simbamove.clientHeight);
    let simbaspeedX = 15 * (Math.random() - 0.5); // gaat met een random snell een x as op
    let simbaspeedY = 15 * (Math.random() - 0.5); // gaat met een random snell een y as op

    function moveImagesimba() {
        simbax += simbaspeedX;
        simbay += simbaspeedY;

        // checkt of die de muur raakt en gaat de andere derectie op
        if (simbax <= 0 || simbax + simbamove.clientWidth >= window.innerWidth) {
            simbaspeedX = -simbaspeedX; //hier door gaat die in de omgekeerde derectie van 
        }
        if (simbay <= 0 || simbay + simbamove.clientHeight >= window.innerHeight) {
            simbaspeedY = -simbaspeedY; // Reverse direction in Y
        }

        simbamove.style.left = simbax + 'px';
        simbamove.style.top = simbay + 'px';

        requestAnimationFrame(moveImagesimba);
    }

    moveImagesimba();
//lion
const lionmove = document.getElementById('lion');
let lionx = Math.random() * (window.innerWidth - lionmove.clientWidth);
let liony = Math.random() * (window.innerHeight - lionmove.clientHeight);
let lionspeedX = 7 * (Math.random() - 0.5); // gaat met een random snelheid een x-as op
let lionspeedY = 7 * (Math.random() - 0.5); // gaat met een random snelheid een y-as op

function moveImagelion() {
    lionx += lionspeedX;
    liony += lionspeedY;

    // checkt of hij de muur raakt en gaat in de andere richting
    if (lionx <= 0 || lionx + lionmove.clientWidth >= window.innerWidth) {
        lionspeedX = -lionspeedX; // hierdoor gaat hij in de omgekeerde richting
    }
    if (liony <= 0 || liony + lionmove.clientHeight >= window.innerHeight) {
        lionspeedY = -lionspeedY; // verandering van richting in de Y-as
}

    lionmove.style.left = lionx + 'px';
    lionmove.style.top = liony + 'px';

    requestAnimationFrame(moveImagelion);
}

moveImagelion();