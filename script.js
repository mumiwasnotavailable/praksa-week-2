const ucitajBtn = document.querySelector("#ucitajBtn");
const obrisiBtn = document.querySelector("#obrisiBtn");
const listaKorisnika = document.querySelector("#listaKorisnika");
const statusText = document.querySelector("#status");

const apiUrl = "https://jsonplaceholder.typicode.com/users";

async function ucitajKorisnike() {
    statusText.textContent = "Učitavanje podataka...";
    statusText.className = "";
    listaKorisnika.innerHTML = "";

    try {
        const odgovor = await fetch(apiUrl);

        if (!odgovor.ok) {
            throw new Error("Greška prilikom dohvaćanja podataka.");
        }

        const korisnici = await odgovor.json();

        prikaziKorisnike(korisnici);

        statusText.textContent = `Uspješno učitano ${korisnici.length} korisnika.`;
        statusText.className = "success";

    } catch (error) {
        statusText.textContent = "Došlo je do greške. Provjeri internet konekciju ili API link.";
        statusText.className = "error";
    }
}

function prikaziKorisnike(korisnici) {
    korisnici.forEach(function (korisnik) {
        listaKorisnika.innerHTML += `
            <div class="card">
                <span class="badge">ID: ${korisnik.id}</span>

                <h3>${korisnik.name}</h3>

                <p><strong>Korisničko ime:</strong> ${korisnik.username}</p>
                <p><strong>Email:</strong> ${korisnik.email}</p>
                <p><strong>Telefon:</strong> ${korisnik.phone}</p>
                <p><strong>Web stranica:</strong> ${korisnik.website}</p>

                <p>
                    <strong>Kompanija:</strong>
                    ${korisnik.company.name}
                </p>

                <p>
                    <strong>Grad:</strong>
                    ${korisnik.address.city}
                </p>
            </div>
        `;
    });
}

function obrisiPrikaz() {
    listaKorisnika.innerHTML = "";
    statusText.textContent = "Prikaz korisnika je obrisan.";
    statusText.className = "";
}

ucitajBtn.addEventListener("click", ucitajKorisnike);
obrisiBtn.addEventListener("click", obrisiPrikaz);