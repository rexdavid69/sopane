import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import GlassLoginLayout from '@/layouts/auth/glass-login-layout';
import { update } from '@/routes/password';

type Props = {
    token: string;
    email: string;
};

export default function ResetPassword({ token, email }: Props) {
    return (
        <GlassLoginLayout title="Reset password">
            <Head title="Reset password" />

            <Form
                {...update.form()}
                transform={(data) => ({ ...data, token, email })}
                resetOnSuccess={['password', 'password_confirmation']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="email" className="text-[#8f2c24]">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={email}
                                    className="h-12 text-[#8f2c24] placeholder:text-[#8f2c24]"
                                    readOnly
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password" className="text-[#8f2c24]">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    autoFocus
                                    className="h-12 text-[#8f2c24] placeholder:text-[#8f2c24]"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password_confirmation" className="text-[#8f2c24]">Confirm password</Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    placeholder="Confirm password"
                                    className="h-12 text-[#8f2c24] placeholder:text-[#8f2c24]"
                                />
                                <InputError message={errors.password_confirmation} />
                            </div>

                            <Button
                                type="submit"
                                className="h-12 w-full bg-[#8f2c24] text-white hover:bg-[#d64c42]"
                                disabled={processing}
                            >
                                {processing && <Spinner />}
                                Reset password
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </GlassLoginLayout>
    );
}