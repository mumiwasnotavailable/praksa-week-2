let kompanije = [
    {
        naziv: "IDK Studio",
        oblast: "IT",
        grad: "Bihać",
        brojZaposlenih: 25,
        opis: "Kompanija koja se bavi razvojem digitalnih rješenja i web aplikacija."
    },
    {
        naziv: "Tech Solutions",
        oblast: "IT",
        grad: "Sarajevo",
        brojZaposlenih: 40,
        opis: "Firma fokusirana na razvoj softverskih rješenja za klijente."
    },
    {
        naziv: "Auto Servis Krajina",
        oblast: "Automobili",
        grad: "Bihać",
        brojZaposlenih: 12,
        opis: "Servis za održavanje i popravku motornih vozila."
    },
    {
        naziv: "Marketing Plus",
        oblast: "Marketing",
        grad: "Tuzla",
        brojZaposlenih: 18,
        opis: "Agencija za digitalni marketing i oglašavanje."
    },
    {
        naziv: "WebLab",
        oblast: "IT",
        grad: "Mostar",
        brojZaposlenih: 15,
        opis: "Mala IT firma koja izrađuje web stranice i aplikacije."
    }
];

const listaKompanija = document.querySelector("#listaKompanija");
const rezultat = document.querySelector("#rezultat");
const naslovListe = document.querySelector("#naslovListe");

const formaKompanije = document.querySelector("#formaKompanije");
const nazivInput = document.querySelector("#naziv");
const oblastInput = document.querySelector("#oblast");
const gradInput = document.querySelector("#grad");
const brojZaposlenihInput = document.querySelector("#brojZaposlenih");
const opisInput = document.querySelector("#opis");

const sveBtn = document.querySelector("#sveBtn");
const itBtn = document.querySelector("#itBtn");
const promijeniNaslovBtn = document.querySelector("#promijeniNaslovBtn");

function prikaziKompanije(lista) {
    listaKompanija.innerHTML = "";

    lista.forEach(function (kompanija, index) {
        listaKompanija.innerHTML += `
            <div class="card">
                <h3>${kompanija.naziv}</h3>
                <p><strong>Oblast:</strong> ${kompanija.oblast}</p>
                <p><strong>Grad:</strong> ${kompanija.grad}</p>
                <p><strong>Broj zaposlenih:</strong> ${kompanija.brojZaposlenih}</p>
                <p>${kompanija.opis}</p>

                <button class="details-btn" onclick="prikaziDetalje(${index})">
                    Prikaži detalje
                </button>

                <button class="delete-btn" onclick="obrisiKompaniju(${index})">
                    Obriši
                </button>
            </div>
        `;
    });
}

function dodajKompaniju(event) {
    event.preventDefault();

    const novaKompanija = {
        naziv: nazivInput.value,
        oblast: oblastInput.value,
        grad: gradInput.value,
        brojZaposlenih: Number(brojZaposlenihInput.value),
        opis: opisInput.value
    };

    kompanije.push(novaKompanija);

    prikaziKompanije(kompanije);

    rezultat.textContent = `Dodana je nova kompanija: ${novaKompanija.naziv}.`;

    formaKompanije.reset();
}

function obrisiKompaniju(index) {
    const obrisanaKompanija = kompanije[index];

    kompanije.splice(index, 1);

    prikaziKompanije(kompanije);

    rezultat.textContent = `Obrisana je kompanija: ${obrisanaKompanija.naziv}.`;
}

function prikaziDetalje(index) {
    const kompanija = kompanije[index];

    rezultat.textContent = `${kompanija.naziv} se nalazi u gradu ${kompanija.grad}. Oblast kompanije je ${kompanija.oblast}, a broj zaposlenih je ${kompanija.brojZaposlenih}.`;
}

function prikaziSveKompanije() {
    prikaziKompanije(kompanije);

    rezultat.textContent = "Prikazane su sve kompanije.";
}

function prikaziITKompanije() {
    const itKompanije = kompanije.filter(function (kompanija) {
        return kompanija.oblast.toLowerCase() === "it";
    });

    prikaziKompanije(itKompanije);

    rezultat.textContent = `Prikazano je ${itKompanije.length} IT kompanija.`;
}

function promijeniNaslov() {
    naslovListe.textContent = "Ažurirana lista kompanija";
    naslovListe.classList.toggle("highlight");

    rezultat.textContent = "Naslov liste je promijenjen klikom na dugme.";
}

formaKompanije.addEventListener("submit", dodajKompaniju);
sveBtn.addEventListener("click", prikaziSveKompanije);
itBtn.addEventListener("click", prikaziITKompanije);
promijeniNaslovBtn.addEventListener("click", promijeniNaslov);

prikaziKompanije(kompanije);