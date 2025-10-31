import axios from "axios";
import React, { useState } from "react";

function Register() {
    const [regform, setregform] = useState({
        name: "",
        email: "",
        password: "",
    });

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setregform((old) => ({ ...old, [name]: value }));
    };

    const reg = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8000/register", {
                name: regform.name,
                email: regform.email,
                password: regform.password,
            })
            .then((response) => {
                if (response.data) {
                    alert("Registered Successfully");
                } else {
                    alert("Invalid Details");
                }
            })
            .catch((error) => console.log(error));
            reset()
    };

    const reset=()=>{
        setregform({
            
        name: "",
        email: "",
        password: "",
    
        })

    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form
                onSubmit={reg}
                className="bg-white shadow-md rounded-lg p-8 w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Register
                </h2>

                {/* Name Field */}
                <div className="mb-4">
                    <label
                        htmlFor="name"
                        className="block text-gray-700 font-medium mb-2"
                    >
                        Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={regform.name}
                        onChange={inputHandler}
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Email Field */}
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="block text-gray-700 font-medium mb-2"
                    >
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={regform.email}
                        onChange={inputHandler}
                        placeholder="Enter your email"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Password Field */}
                <div className="mb-6">
                    <label
                        htmlFor="password"
                        className="block text-gray-700 font-medium mb-2"
                    >
                        Password
                    </label>
                    <input
                        type="password"
                        name="password"
                        value={regform.password}
                        onChange={inputHandler}
                        placeholder="Create a password"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                    Register
                </button>

                {/* Footer */}
                <p className="text-center text-gray-600 text-sm mt-4">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Login
                    </a>
                </p>
            </form>
        </div>
    );
}

export default Register;
