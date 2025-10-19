import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { z } from "zod";

const loginSchema = z.object({
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Mot de passe trop court"),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
    const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
    const [error, setError] = useState<string>("");
    const navigate = useNavigate();

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const result = loginSchema.safeParse(form);

        if (!result.success) {
            setError(result.error.errors[0].message);
            return;
        }

        // Simule une connexion
        navigate("/profile");
    };

    return (
        <form onSubmit={onSubmit}>
            <h2>Connexion</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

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
            <button type="submit">Se connecter</button>
            <ul>
                <li>
                    <Link to='/'>Inscriptions</Link>
                </li>
            </ul>
        </form>
    );
};

export default Login;
