import { useEffect, useState } from "react";
import "./App.css";

const starterEvents = [
  {
    id: 1,
    title: "Design Meetup",
    category: "Community",
    date: "2026-08-15",
    venue: "City Hall",
    capacity: 80,
  },
  {
    id: 2,
    title: "React Workshop",
    category: "Workshop",
    date: "2026-08-22",
    venue: "Tech Hub",
    capacity: 35,
  },
];

function App() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("events");
    return saved ? JSON.parse(saved) : starterEvents;
  });
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    category: "Community",
    date: "",
    venue: "",
    capacity: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const visibleEvents = events.filter((event) =>
    `${event.title} ${event.category} ${event.venue}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(e) {
    e.preventDefault();

    const eventData = { ...form, capacity: Number(form.capacity) };

    if (editingId) {
      setEvents(events.map((event) =>
        event.id === editingId ? { ...eventData, id: editingId } : event
      ));
      setEditingId(null);
    } else {
      setEvents([{ ...eventData, id: Date.now() }, ...events]);
    }

    setForm({
      title: "",
      category: "Community",
      date: "",
      venue: "",
      capacity: "",
    });
  }

  function editEvent(event) {
    setEditingId(event.id);
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      venue: event.venue,
      capacity: event.capacity,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteEvent(id) {
    if (window.confirm("Delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  }

  return (
    <main className="app">
      <header className="hero">
        <span className="eyebrow">PLAN • CONNECT • CELEBRATE</span>
        <h1>Event<span>ful.</span></h1>
        <p>Your events, beautifully organized.</p>
        <div className="count">{events.length} events planned</div>
      </header>

      <section className="panel">
        <h2>{editingId ? "Edit event" : "Create an event"}</h2>
        <form onSubmit={handleSubmit} className="event-form">
          <input
            placeholder="Event name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Community</option>
            <option>Workshop</option>
            <option>Conference</option>
            <option>Social</option>
          </select>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
          <input
            placeholder="Venue"
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            required
          />
          <input
            type="number"
            min="1"
            placeholder="Attendee limit"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            required
          />
          <button className="primary" type="submit">
            {editingId ? "Save changes" : "Add event"}
          </button>
          {editingId && (
            <button
              className="cancel"
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({
                  title: "",
                  category: "Community",
                  date: "",
                  venue: "",
                  capacity: "",
                });
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="events-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR CALENDAR</span>
            <h2>Upcoming events</h2>
          </div>
          <input
            className="search"
            placeholder="Search events, venues..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="event-grid">
          {visibleEvents.map((event) => (
            <article className="event-card" key={event.id}>
              <span className="tag">{event.category}</span>
              <h3>{event.title}</h3>
              <p>📅 {event.date}</p>
              <p>📍 {event.venue}</p>
              <p>👥 Up to {event.capacity} attendees</p>
              <div className="actions">
                <button onClick={() => editEvent(event)}>Edit</button>
                <button className="delete" onClick={() => deleteEvent(event.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
          {visibleEvents.length === 0 && (
            <p className="empty">No matching events. Try another search.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
