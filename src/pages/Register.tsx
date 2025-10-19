import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import '../../src/pages/style.css'

const schema = z.object({
    fullname: z.string().min(3, "Le nom complet doit contenir au moins 3 caractères"),
    email: z.string().email("Adresse email invalide"),
    password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
});

type RegisterForm = z.infer<typeof schema>;

const Register: React.FC = () => {
    const [form, setForm] = useState<RegisterForm>({
        fullname: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState<string>("");
    const navigate = useNavigate();

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const result = schema.safeParse(form);

        if (!result.success) {
            setError(result.error.errors[0].message);
            return;
        }

        localStorage.setItem("fullname", form.fullname);
        navigate("/profile");
    };

    return (
        <form onSubmit={onSubmit}>
            <h2>Inscription</h2> <br />
            {error && <p style={{ color: "red" }}>{error}</p>}

            <input
                name="fullname"
                type="text"
                placeholder="Nom complet"
                value={form.fullname}
                onChange={onChange}
            /> <br />
            <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={onChange}
            /> <br />
            <input
                name="password"
                type="password"
                placeholder="Mot de passe"
                value={form.password}
                onChange={onChange}
            /> <br />
            <button type="submit">S'inscrire</button>
            <ul>
                <li>
                    <Link to='/login'>Connexion</Link>
                </li>
            </ul>
        </form>
    );
};

export default Register;
