<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class PaystackController extends Controller
{
    /**
     * Initialize Paystack payment
     */
    public function initialize(Order $order)
    {
        // सुरक्षा: ensure user owns the order
        abort_unless($order->user_id === auth()->id(), 403);

        $response = Http::withToken(config('services.paystack.secret_key'))
            ->post('https://api.paystack.co/transaction/initialize', [
                'email' => auth()->user()->email,
                'amount' => (int) ($order->total * 100), // MUST be integer (kobo)
                'callback_url' => route('dashboard.paystack.callback'),
                'metadata' => [
                    'order_id' => $order->id,
                ],
            ]);

        $data = $response->json();

        if (!$data['status']) {
            return back()->with('error', 'Payment initialization failed');
        }

        return redirect($data['data']['authorization_url']);
    }

    /**
     * Handle Paystack callback
     */
    public function callback(Request $request)
    {
        $reference = $request->reference;

        if (!$reference) {
            return redirect('/dashboard/orders')
                ->with('error', 'No payment reference found');
        }

        // Verify payment with Paystack
        $response = Http::withToken(config('services.paystack.secret_key'))
            ->get("https://api.paystack.co/transaction/verify/{$reference}");

        $data = $response->json();

        if (!$data['status'] || $data['data']['status'] !== 'success') {
            return redirect('/dashboard/orders')
                ->with('error', 'Payment verification failed');
        }

        // Get order ID from metadata
        $orderId = $data['data']['metadata']['order_id'] ?? null;

        if (!$orderId) {
            return redirect('/dashboard/orders')
                ->with('error', 'Invalid payment metadata');
        }

        $order = Order::findOrFail($orderId);

        // جلوگیری از duplicate payment
        $alreadyPaid = $order->payments()
            ->where('reference', $reference)
            ->exists();

        if (!$alreadyPaid) {
            // Save payment record
            $order->payments()->create([
                'reference' => $reference,
                'amount' => $order->total,
                'method' => 'paystack',
                'status' => 'paid',
                'transaction_data' => $data,
            ]);
        }

        // Update order
        $order->update([
            'payment_status' => 'paid',
            'payment_method' => 'paystack',
            'status' => 'Processing',
        ]);

        return redirect('/dashboard/orders')
            ->with('success', 'Payment successful!');
    }
}