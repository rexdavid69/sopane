import { Form, Head } from '@inertiajs/react'
import InputError from '@/components/input-error'
import TextLink from '@/components/text-link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import GlassLoginLayout from '@/layouts/auth/glass-login-layout'
import { login } from '@/routes'
import { store } from '@/routes/register'

export default function Register() {
    return (
        <GlassLoginLayout title="Create Sopane Account">
            <Head title="Register" />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-8"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="flex flex-col gap-6">

                            {/* Name */}
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="name" className="text-white">
                                    Full Name
                                </Label>

                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="John Doe"
                                    className="h-12 border-white/20 bg-white/10 text-white placeholder:text-gray-300"
                                />

                                <InputError
                                    message={errors.name}
                                    className="mt-1"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="email" className="text-white">
                                    Email Address
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="email@example.com"
                                    className="h-12 border-white/20 bg-white/10 text-white placeholder:text-gray-300"
                                />

                                <InputError message={errors.email} />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password" className="text-white">
                                    Password
                                </Label>

                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Create password"
                                    className="h-12 border-white/20 bg-white/10 text-white placeholder:text-gray-300"
                                />

                                <InputError message={errors.password} />
                            </div>

                            {/* Confirm Password */}
                            <div className="flex flex-col gap-2">
                                <Label
                                    htmlFor="password_confirmation"
                                    className="text-white"
                                >
                                    Confirm Password
                                </Label>

                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Confirm password"
                                    className="h-12 border-white/20 bg-white/10 text-white placeholder:text-gray-300"
                                />

                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            {/* Register Button */}
                            <Button
                                type="submit"
                                className="mt-4 h-12 w-full bg-sky-600 text-white hover:bg-sky-700"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                Create account
                            </Button>
                        </div>

                        {/* Login Link */}
                        <div className="text-center text-sm text-gray-300">
                            Already have an account?{' '}
                            <TextLink
                                href={login()}
                                className="text-sky-400 hover:text-sky-300"
                                tabIndex={6}
                            >
                                Log in
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </GlassLoginLayout>
    )
}