"use client";

import { HTTP_BACKEND } from "@/config";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";


export function AuthPage({isSignin}: {
    isSignin: boolean
}) {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);

    async function submit() {
        setError(null);

        try {
            if (!isSignin) {
                await axios.post(`${HTTP_BACKEND}/signup`, {
                    username,
                    password,
                    name
                });
            }

            const response = await axios.post(`${HTTP_BACKEND}/signin`, {
                username,
                password
            });

            localStorage.setItem("token", response.data.token);
            router.push("/canvas/1");
        } catch (e) {
            setError(isSignin ? "Invalid username or password." : "Could not create account.");
        }
    }

    return <div className="w-screen h-screen flex justify-center items-center">
        <div className="p-6 m-2 bg-white rounded">
            <div className="p-2">
                <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Email"></input>
            </div>
            {!isSignin && <div className="p-2">
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Name"></input>
            </div>}
            <div className="p-2">
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password"></input>
            </div>
            {error && <div className="p-2 text-sm text-red-600">{error}</div>}

            <div className="pt-2">
                <button className="bg-red-200 rounded p-2" onClick={submit}>{isSignin ? "Sign in" : "Sign up"}</button>
            </div>
        </div>
    </div>

}
