import { Form, useActionData } from "react-router";

export default function LoginPage() {
    const actionData = useActionData<{ error?: string }>();

    return (
        <div className="max-w-md mx-auto p-6 space-y-4">
            <h1 className="text-2xl font-bold">Login</h1>

            {actionData?.error && (
                <div className="text-red-500">{actionData.error}</div>
            )}

            <Form method="post" className="space-y-4">
                <div>
                    <label htmlFor="agentId" className="block">Agent ID</label>
                    <input
                        type="text"
                        name="agentId"
                        id="agentId"
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block">Password</label>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        className="input input-bordered w-full"
                        autoComplete="current-password"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-full">Sign In</button>
            </Form>
        </div>
    );
}
