import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function About({ user }) {
    const [users, setUsers] = useState(null);
    const [message, setMessage] = useState("");

    const load = () =>
        api("/users").then((data) => 
        setUsers(data.users)).catch((err) => 
        setMessage(err.message));

    useEffect(() => { load(); 
      }, 
    []);

    async function save(e) {
        e.preventDefault();
        try {
            await api("/users/me", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({ 
                    about: e.target.about.value 
                }),
            });
            setMessage("Saved");
            load();
        } catch (err) {
            setMessage(err.message);
        }
      }

      if (!users)
        return <p>{message || "Loading..."}</p>;
        const mine = users.find((u) => 
            u._id === user?.id);

        return (
            <main>
                <h1>About our writers</h1>
                {user && (
                    <form onSubmit={save} key={user._id}>
                        <textarea 
                          name="about"
                          defaultValue={mine?.about}
                          maxLength={500}
                          rows={4}
                          placeholder="Write about yourself"
                          style={{ width: "100%"}}
                        />
                        <button>Save my note</button>
                    </form>
                )}
                {message && <p>{message}</p>}
                {users.map((u) => (
                    <article key={u._id}>
                      <h2>{u.name}</h2>
                      <p>{u.about}</p>
                    </article>
                  ))}
            </main>
        );
}