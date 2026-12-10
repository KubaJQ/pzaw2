import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

type FormErrors = Partial<
  Record<"name" | "email" | "phone" | "ticketType", string>
>;

const MAX_SEATS = 10;

const initialGuests: Guest[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

function generujInicjaly(name: string): string {
  const czesci = name.trim().split(/\s+/);
  let inicjaly = "";

  for (let i = 0; i < czesci.length; i++) {
    if (czesci[i].length > 0) {
      inicjaly += czesci[i][0].toUpperCase();
    }
  }

  return inicjaly;
}

function czyWielkaLitera(znak: string): boolean {
  return znak === znak.toUpperCase() && znak !== znak.toLowerCase();
}

function walidujImieINazwisko(name: string): string | null {
  const oczyszczone = name.trim();

  if (oczyszczone.length === 0) {
    return "Imię i nazwisko nie może być puste.";
  }

  if (oczyszczone.length < 3) {
    return "Imię i nazwisko musi mieć minimum 3 znaki.";
  }

  const wyrazy = oczyszczone.split(/\s+/);
  if (wyrazy.length < 2) {
    return "Podaj imię oraz nazwisko.";
  }

  for (let i = 0; i < wyrazy.length; i++) {
    const wyraz = wyrazy[i];
    if (!czyWielkaLitera(wyraz[0])) {
      return "Pierwsza litera imienia i nazwiska powinna być wielką literą.";
    }
  }

  return null;
}

function walidujEmail(email: string): string | null {
  const oczyszczony = email.trim();

  if (oczyszczony.length === 0) {
    return "Adres e-mail nie może być pusty.";
  }

  const malpaIndex = oczyszczony.indexOf("@");
  const kropkaPoMalpie = oczyszczony.indexOf(".", malpaIndex);

  if (
    malpaIndex <= 0 ||
    kropkaPoMalpie <= malpaIndex + 1 ||
    kropkaPoMalpie === oczyszczony.length - 1 ||
    oczyszczony.includes(" ")
  ) {
    return "Podaj poprawny adres e-mail.";
  }

  return null;
}

function normalizujTelefon(phone: string): string {
  const bezSpacji = phone.replace(/\s+/g, "");
  if (bezSpacji.startsWith("+48")) {
    return bezSpacji;
  }
  return "+48" + bezSpacji;
}

function walidujTelefon(phone: string): string | null {
  const bezSpacji = phone.trim().replace(/\s+/g, "");

  if (bezSpacji.length === 0) {
    return "Numer telefonu nie może być pusty.";
  }

  let cyfry = bezSpacji;
  if (bezSpacji.startsWith("+48")) {
    cyfry = bezSpacji.slice(3);
  }

  // Sprawdź czy pozostałe znaki to same cyfry
  for (let i = 0; i < cyfry.length; i++) {
    if (cyfry[i] < "0" || cyfry[i] > "9") {
      return "Numer telefonu może zawierać tylko cyfry i spacje (oraz opcjonalnie +48).";
    }
  }

  if (cyfry.length !== 9) {
    return "Numer telefonu musi zawierać 9 cyfr (lub 12 znaków z +48).";
  }

  return null;
}

function walidujRodzajBiletu(ticketType: string): string | null {
  const dostepneBilety = ["standard", "student", "vip", "premium", "speaker"];
  if (!dostepneBilety.includes(ticketType)) {
    return "Wybierz rodzaj biletu.";
  }
  return null;
}

function walidujFormularz(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const bladImienia = walidujImieINazwisko(values.name);
  if (bladImienia) {
    errors.name = bladImienia;
  }

  const bladEmaila = walidujEmail(values.email);
  if (bladEmaila) {
    errors.email = bladEmaila;
  }

  const bladTelefonu = walidujTelefon(values.phone);
  if (bladTelefonu) {
    errors.phone = bladTelefonu;
  }

  const bladBiletu = walidujRodzajBiletu(values.ticketType);
  if (bladBiletu) {
    errors.ticketType = bladBiletu;
  }

  return errors;
}

function pobierzKlaseBiletu(ticketType: string): string {
  if (ticketType === "vip") {
    return "badge bg-warning text-dark";
  }
  if (ticketType === "student") {
    return "badge bg-success";
  }
  if (ticketType === "premium") {
    return "badge bg-info text-dark";
  }
  if (ticketType === "speaker") {
    return "badge bg-dark";
  }
  return "badge bg-primary";
}

function pobierzEtykieteBiletu(ticketType: string): string {
  if (ticketType === "vip") return "VIP";
  if (ticketType === "student") return "Student";
  if (ticketType === "premium") return "Premium";
  if (ticketType === "speaker") return "Speaker";
  return "Standard";
}

interface GuestFormProps {
  onAddGuest: (guest: Omit<Guest, "id">) => void;
  isFull: boolean;
}

function GuestForm({ onAddGuest, isFull }: GuestFormProps) {
  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "+48",
    ticketType: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<"name" | "email" | "phone" | "ticketType", boolean>>
  >({});

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { id, value } = e.target;
    setFormValues({
      ...formValues,
      [id]: value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isFull) {
      return;
    }

    const validationErrors = walidujFormularz(formValues);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      ticketType: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onAddGuest({
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      phone: normalizujTelefon(formValues.phone),
      ticketType: formValues.ticketType,
    });

    setFormValues({
      name: "",
      email: "",
      phone: "+48",
      ticketType: "",
    });
    setErrors({});
    setTouched({});
  }

  function klasaPola(
    pole: "name" | "email" | "phone" | "ticketType",
    bazowa: string,
  ) {
    if (!touched[pole]) {
      return bazowa;
    }
    if (errors[pole]) {
      return bazowa + " is-invalid";
    }
    return bazowa + " is-valid";
  }

  return (
    <section className="card shadow-sm p-4">
      <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>

      <form noValidate onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Imię i nazwisko
          </label>
          <input
            type="text"
            id="name"
            className={klasaPola("name", "form-control")}
            placeholder="Jan Kowalski"
            value={formValues.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Adres e-mail
          </label>
          <input
            type="email"
            id="email"
            className={klasaPola("email", "form-control")}
            placeholder="jan@example.com"
            value={formValues.email}
            onChange={handleChange}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Numer telefonu
          </label>
          <input
            type="tel"
            id="phone"
            className={klasaPola("phone", "form-control")}
            placeholder="+48501123456"
            value={formValues.phone}
            onChange={handleChange}
          />
          {errors.phone && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="ticketType" className="form-label">
            Rodzaj biletu
          </label>
          <select
            id="ticketType"
            className={klasaPola("ticketType", "form-select")}
            value={formValues.ticketType}
            onChange={handleChange}
          >
            <option value="">Wybierz rodzaj biletu...</option>
            <option value="standard">Standard</option>
            <option value="student">Student</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
            <option value="speaker">Speaker</option>
          </select>
          {errors.ticketType && (
            <div className="invalid-feedback">{errors.ticketType}</div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={isFull}
        >
          {isFull ? "Brak wolnych miejsc" : "Dodaj uczestnika"}
        </button>
      </form>
    </section>
  );
}

interface GuestItemProps {
  guest: Guest;
  onDeleteGuest: (id: number) => void;
}

function GuestItem({ guest, onDeleteGuest }: GuestItemProps) {
  const initials = generujInicjaly(guest.name);

  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">{initials}</div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{guest.name}</div>
          <div className="small text-secondary">{guest.email}</div>
          <div className="small text-secondary">{guest.phone}</div>
        </div>

        <div className="text-end">
          <span className={pobierzKlaseBiletu(guest.ticketType)}>
            {pobierzEtykieteBiletu(guest.ticketType)}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={() => onDeleteGuest(guest.id)}
            >
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [searchText, setSearchText] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("all");

  const registeredCount = guests.length;
  const freeSeats = MAX_SEATS - registeredCount;
  const isFull = freeSeats <= 0;

  function handleAddGuest(newGuestData: Omit<Guest, "id">) {
    if (isFull) {
      return;
    }

    const nextId =
      guests.length > 0 ? Math.max(...guests.map((g) => g.id)) + 1 : 1;

    const newGuest: Guest = {
      id: nextId,
      name: newGuestData.name,
      email: newGuestData.email,
      phone: newGuestData.phone,
      ticketType: newGuestData.ticketType,
    };

    setGuests([...guests, newGuest]);
  }

  function handleDeleteGuest(id: number) {
    setGuests(guests.filter((guest) => guest.id !== id));
  }

  const filteredGuests = guests.filter((guest) => {
    const query = searchText.trim().toLowerCase();
    const matchesText =
      query === "" ||
      guest.name.toLowerCase().includes(query) ||
      guest.email.toLowerCase().includes(query) ||
      guest.phone.toLowerCase().includes(query);

    const matchesTicket =
      selectedTicket === "all" || guest.ticketType === selectedTicket;

    return matchesText && matchesTicket;
  });

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* HEADER */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {registeredCount}{" "}
                <span className="fs-6 text-secondary">/ {MAX_SEATS}</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div
                className={
                  freeSeats > 0
                    ? "display-6 fw-bold text-success"
                    : "display-6 fw-bold text-danger"
                }
              >
                {freeSeats}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                {!isFull ? (
                  <span className="badge bg-success fs-6">
                    Rejestracja otwarta
                  </span>
                ) : (
                  <span className="badge bg-danger fs-6">
                    Brak wolnych miejsc
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* REGISTRATION FORM */}
          <div className="col-lg-4">
            <GuestForm onAddGuest={handleAddGuest} isFull={isFull} />
          </div>

          {/* GUEST LIST */}
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>
                <span className="badge bg-primary">
                  {filteredGuests.length} uczestników
                </span>
              </div>

              {/* SEARCH AND FILTER */}
              <div className="row g-2 mb-4">
                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>

                <div className="col-md-5">
                  <select
                    className="form-select"
                    value={selectedTicket}
                    onChange={(e) => setSelectedTicket(e.target.value)}
                  >
                    <option value="all">Wszystkie bilety</option>
                    <option value="standard">Standard</option>
                    <option value="student">Student</option>
                    <option value="vip">VIP</option>
                    <option value="premium">Premium</option>
                    <option value="speaker">Speaker</option>
                  </select>
                </div>
              </div>

              {/* GUEST ITEMS */}
              {filteredGuests.length > 0 ? (
                <div className="list-group list-group-flush">
                  {filteredGuests.map((guest) => (
                    <GuestItem
                      key={guest.id}
                      guest={guest}
                      onDeleteGuest={handleDeleteGuest}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center text-secondary py-4">
                  Brak uczestników spełniających kryteria wyszukiwania.
                </div>
              )}
            </section>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>
      </main>
    </>
  );
}

export default App;
