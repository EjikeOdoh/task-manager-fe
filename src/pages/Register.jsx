import { Link } from "react-router";
import Input from "../components/Input";

export default function Register() {

    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <form className="py-20 rounded-xl w-150 border-2 space-y-5 border-blue-200">
                <h1 className="text-blue-700 font-bold text-3xl text-center">Create an Account</h1>

                <div className="w-3/4 mx-auto space-y-4">
                    <Input
                        label={"Email"}
                        type={"email"}
                    />
                    <Input
                        label={"Password"}
                        type={"password"}
                    />
                </div>
                <button className="bg-blue-700 text-white w-50 flex text-center mx-auto cursor-pointer h-12 items-center justify-center rounded-lg">Login</button>
            </form>
            <p className="mt-5">Already have an account? <Link to={"/"} className="text-blue-700">Login instead</Link></p>
        </div>
    )
}