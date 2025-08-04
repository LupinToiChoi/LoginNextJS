import { useState } from 'react'
import BaseButton from '@/components/atoms/Button'
import { Message } from '@/components/atoms/Message'
import { Label } from '@/components/atoms/Label';
import Link from 'next/link';
import { ComplexInput } from '../molecules/ComplexInput';
import { useUser } from '@/hooks/useUser';

export function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { message, handleLogin } = useUser();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        console.log('rendering...')
        await handleLogin(email, password)
    }

    return (
        <div className=" sm:mx-auto sm:w-full sm:max-w-sm">
            {message && <Message message={message} />}

            <form onSubmit={handleSubmit} className="space-y-6">
                <ComplexInput
                    labelProps={{
                        text: 'Email',
                        className: 'text-left text-2xl font-bold tracking-tight text-gray-900'
                    }}
                    inputProps={{
                        id: 'email',
                        name: 'email',
                        type: 'text',
                        value: email,
                        onChange: (e) => setEmail(e.target.value),
                        required: true,

                    }}
                >

                </ComplexInput>
                <ComplexInput
                    labelProps={{
                        text: 'Password',
                        className: 'text-left text-2xl font-bold tracking-tight text-gray-900'
                    }}
                    inputProps={{
                        id: 'password',
                        name: 'password',
                        type: 'text',
                        value: password,
                        onChange: (e) => setPassword(e.target.value),
                        required: true,

                    }}
                >

                </ComplexInput>
                < div className="flex items-center  justify-between">
                    <div className='flex  items-center'>
                        <label className="relative  cursor-pointer">
                            <input type="checkbox" value="" className="peer sr-only" />
                        </label>
                        <Label text="Remember me" htmlFor="remember" className="flex pl-2 items-center">
                        </Label>
                    </div>

                    <Link href="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-500">
                        Forgot your password?
                    </Link>
                </div>
                <BaseButton
                    text="Submit"
                    onClick={() => { handleSubmit }}
                />
                <BaseButton
                    text="Login with Google"
                    type="social"
                    onClick={() => { }}

                />


            </form>
        </div >
    )
}