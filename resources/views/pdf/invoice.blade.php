<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Invoice</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #333;
        }

        .container {
            padding: 20px;
        }

        .header table {
            width: 100%;
        }

        .logo {
            font-size: 20px;
            font-weight: bold;
        }

        .invoice-title {
            text-align: right;
        }

        .invoice-title h2 {
            margin: 0;
        }

        .status {
            display: inline-block;
            padding: 4px 10px;
            font-size: 10px;
            border-radius: 12px;
            color: #fff;
        }

        .paid {
            background-color: #16a34a;
        }

        .pending {
            background-color: #f59e0b;
        }

        .section {
            margin-top: 20px;
        }

        .section h4 {
            margin-bottom: 5px;
        }

        table.items {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }

        table.items th {
            background: #f3f4f6;
            text-align: left;
            padding: 8px;
            border-bottom: 1px solid #ddd;
        }

        table.items td {
            padding: 8px;
            border-bottom: 1px solid #eee;
        }

        .totals {
            margin-top: 20px;
            width: 100%;
        }

        .totals td {
            padding: 6px;
        }

        .right {
            text-align: right;
        }

        .grand-total {
            font-size: 14px;
            font-weight: bold;
        }

        .footer {
            margin-top: 40px;
            font-size: 11px;
            text-align: center;
            color: #777;
        }
    </style>
</head>

<body>
<div class="container">

    <!-- HEADER -->
    <div class="header">
        <table>
            <tr>
                <td>
                    <div class="logo">Sopane Global</div>
                    <div>info@sopane.com</div>
                    <div>+234 XXX XXX XXXX</div>
                </td>

                <td class="invoice-title">
                    <h2>INVOICE</h2>
                    <div>#INV-{{ str_pad($order->id, 5, '0', STR_PAD_LEFT) }}</div>
                    <div>{{ $order->created_at->format('M d, Y') }}</div>

                    <div style="margin-top: 5px;">
                        <span class="status {{ $order->payment_status === 'paid' ? 'paid' : 'pending' }}">
                            {{ strtoupper($order->payment_status ?? 'PENDING') }}
                        </span>
                    </div>
                </td>
            </tr>
        </table>
    </div>

    <!-- BILL TO -->
    <div class="section">
        <h4>Bill To</h4>
        <div>{{ $order->user->name }}</div>
        <div>{{ $order->user->email }}</div>
    </div>

    <!-- ITEMS -->
    <table class="items">
        <thead>
            <tr>
                <th>Item</th>
                <th width="80">Qty</th>
                <th width="100">Price</th>
                <th width="100">Total</th>
            </tr>
        </thead>

        <tbody>
        @foreach ($order->items as $item)
            <tr>
                <td>
                    {{ $item->product?->name ?? $item->product_name_snapshot ?? 'Product' }}
                </td>

                <td>{{ $item->quantity }}</td>

                <td>₦{{ number_format((float)($item->price ?? 0), 2) }}</td>

                <td>
                    ₦{{ number_format(
                        (float)($item->subtotal ?? ($item->price * $item->quantity)),
                        2
                    ) }}
                </td>
            </tr>
        @endforeach
        </tbody>
    </table>

    <!-- TOTALS -->
    @php
        $computedTotal = $order->items->sum(function ($item) {
            return $item->subtotal ?? ($item->price * $item->quantity);
        });
    @endphp

    <table class="totals">
        <tr>
            <td></td>
            <td class="right">Subtotal:</td>
            <td class="right">₦{{ number_format($computedTotal, 2) }}</td>
        </tr>

        <tr>
            <td></td>
            <td class="right grand-total">Total:</td>
            <td class="right grand-total">₦{{ number_format((float)$order->total, 2) }}</td>
        </tr>
    </table>

    <!-- FOOTER -->
    <div class="footer">
        Thank you for your business.<br>
        This invoice was generated automatically by Sopane Global.
    </div>

</div>
</body>
</html>