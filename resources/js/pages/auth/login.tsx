import { Form, Head } from '@inertiajs/react'
import InputError from '@/components/input-error'
import TextLink from '@/components/text-link'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import GlassLoginLayout from '@/layouts/auth/glass-login-layout'
import { register } from '@/routes'
import { store } from '@/routes/login'
import { request } from '@/routes/password'

type Props = {
    status?: string
    canResetPassword: boolean
    canRegister: boolean
}

export default function Login({
    status,
    canResetPassword,
    canRegister,
}: Props) {
    return (
        <GlassLoginLayout title="Sign in to Sopane Global">
            <Head title="Log in" />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-8"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="flex flex-col gap-6">

                            {/* Email */}
                            <div className="flex flex-col gap-2">
                                <Label
                                    htmlFor="email"
                                    className="text-sm text-gray-200"
                                >
                                    Email address
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="email@example.com"
                                    className="h-12 border-white/10 bg-white/10 text-white placeholder:text-gray-400 focus:border-sky-400"
                                />

                                <InputError message={errors.email} />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center">
                                    <Label
                                        htmlFor="password"
                                        className="text-sm text-gray-200"
                                    >
                                        Password
                                    </Label>

                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm text-sky-400 hover:text-sky-300"
                                            tabIndex={5}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>

                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Password"
                                    className="h-12 border-white/10 bg-white/10 text-white placeholder:text-gray-400 focus:border-sky-400"
                                />

                                <InputError message={errors.password} />
                            </div>

                            {/* Remember */}
                            <div className="flex items-center gap-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                />

                                <Label
                                    htmlFor="remember"
                                    className="text-sm text-gray-300"
                                >
                                    Remember me
                                </Label>
                            </div>

                            {/* Login Button */}
                            <Button
                                type="submit"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                                className="mt-4 h-12 w-full bg-sky-500 font-medium text-white hover:bg-sky-600"
                            >
                                {processing && <Spinner />}
                                Log in
                            </Button>
                        </div>

                        {/* Register */}
                        {canRegister && (
                            <div className="text-center text-sm text-gray-400">
                                Don't have an account?{' '}
                                <TextLink
                                    href={register()}
                                    className="text-sky-400 hover:text-sky-300"
                                    tabIndex={5}
                                >
                                    Sign up
                                </TextLink>
                            </div>
                        )}
                    </>
                )}
            </Form>

            {/* Status Message */}
            {status && (
                <div className="mt-6 text-center text-sm font-medium text-green-400">
                    {status}
                </div>
            )}
        </GlassLoginLayout>
    )
}