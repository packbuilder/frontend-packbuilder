import type { User } from "@/types/user"
import { Link } from "@tanstack/react-router"
import { Button } from "../ui/button"

export default function LoginPrompt({curUser, text} : {curUser: User | null, text: string}) {
    if(!curUser) {
        return (
            <div className='flex flex-col gap-2 items-center justify-center w-full'>
                <h3 className="text-sm text-center font-bold mt-4 max-w-3/4">
                    {text}
                </h3>
                <div className="flex gap-2">
                    <Link to='/login'>
                        <Button variant={"default"}>
                            Login
                        </Button>
                    </Link>
                    <Link to='/login/create-account'>
                        <Button variant={"default"}>
                            Sign up
                        </Button>
                    </Link>
                </div>
            </div>
        )
    }

    if(!curUser.emailVerified) {
        return (
            <div className="flex flex-col items-center justify-center">
                <h3 className="text-sm text-center font-bold mt-4 max-w-3/4">
                    In order to create and edit suggestions and modpacks, you must verify your email. 
                    <br /> 
                    <Link to="/profile/verify-email">
                        <Button variant={"default"}>
                            Verify your email.
                        </Button>
                    </Link>
                </h3>
            </div>
        )
    }

    return;
}