<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller

{
public function uploadProof(Request $request, $orderId)
{
    $request->validate([
        'proof' => 'required|image|max:2048',
    ]);

    $order = Order::where('id', $orderId)
        ->where('user_id', auth()->id())
        ->firstOrFail();

    // 🚨 BLOCK DUPLICATES
    if (in_array($order->payment_status, ['proof_uploaded', 'paid'])) {
        return back()->with('error', 'Payment proof already submitted.');
    }

    $path = $request->file('proof')->store('payments', 'public');

    Payment::create([
        'order_id' => $order->id,
        'amount' => $order->total,
        'method' => 'bank_transfer',
        'status' => 'proof_uploaded',
        'proof' => $path,
    ]);

    $order->update([
        'payment_status' => 'proof_uploaded',
        'payment_method' => 'bank_transfer',
    ]);

    return back()->with('success', 'Payment proof uploaded successfully.');
}
}