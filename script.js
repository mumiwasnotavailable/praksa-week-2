const kompanije = [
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

const listaKompanija = document.getElementById("listaKompanija");
const rezultat = document.getElementById("rezultat");

function prikaziKompanije(lista) {
    listaKompanija.innerHTML = "";

    lista.forEach(function (kompanija) {
        listaKompanija.innerHTML += `
            <div class="card">
                <h3>${kompanija.naziv}</h3>
                <p><strong>Oblast:</strong> ${kompanija.oblast}</p>
                <p><strong>Grad:</strong> ${kompanija.grad}</p>
                <p><strong>Broj zaposlenih:</strong> ${kompanija.brojZaposlenih}</p>
                <p>${kompanija.opis}</p>
            </div>
        `;
    });
}

function prikaziSve() {
    prikaziKompanije(kompanije);
    rezultat.textContent = "Prikazane su sve kompanije.";
}

function prikaziITKompanije() {
    const itKompanije = kompanije.filter(function (kompanija) {
        return kompanija.oblast === "IT";
    });

    prikaziKompanije(itKompanije);
    rezultat.textContent = `Pronađeno je ${itKompanije.length} IT kompanija.`;
}

function pronadjiKompaniju() {
    const pronadjenaKompanija = kompanije.find(function (kompanija) {
        return kompanija.naziv === "IDK Studio";
    });

    rezultat.textContent = `${pronadjenaKompanija.naziv} se nalazi u gradu ${pronadjenaKompanija.grad} i ima ${pronadjenaKompanija.brojZaposlenih} zaposlenih.`;
}

const naziviKompanija = kompanije.map(function (kompanija) {
    return kompanija.naziv;
});

console.log("Nazivi kompanija:", naziviKompanija);

prikaziKompanije(kompanije);