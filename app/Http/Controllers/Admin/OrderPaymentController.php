<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;

class OrderPaymentController extends Controller
{
   public function approve($orderId)
{
    $order = Order::with('latestPayment')->findOrFail($orderId);

    $payment = $order->latestPayment;

    if (!$payment || !$payment->proof) {
        return back()->with('error', 'No payment proof found');
    }

    $payment->update([
        'status' => 'paid',
    ]);

    $order->update([
        'payment_status' => 'paid',
        'status' => 'Processing',
    ]);

    return back()->with('success', 'Payment approved');
}

    public function reject($orderId)
    {
        $order = Order::findOrFail($orderId);

        $payment = Payment::where('order_id', $orderId)->latest()->first();

        if ($payment) {
            $payment->status = 'rejected';
            $payment->save();
        }

        $order->payment_status = 'rejected';
        $order->save();

        return back()->with('error', 'Payment rejected');
    }
}