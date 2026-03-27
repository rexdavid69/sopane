import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import GlassLoginLayout from '@/layouts/auth/glass-login-layout';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
        <GlassLoginLayout title="Confirm your password">
            <Head title="Confirm password" />

            <Form {...store.form()} resetOnSuccess={['password']} className="flex flex-col gap-6">
                {({ processing, errors }) => (
                    <>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password" className="text-[#8f2c24]">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    autoComplete="current-password"
                                    autoFocus
                                    className="h-12 text-[#8f2c24] placeholder:text-[#8f2c24]"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <Button
                                type="submit"
                                className="h-12 w-full bg-[#8f2c24] text-white hover:bg-[#d64c42]"
                                disabled={processing}
                            >
                                {processing && <Spinner />}
                                Confirm password
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </GlassLoginLayout>
    );
}