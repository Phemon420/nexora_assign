const Invoice = ({ invoiceData, onNavigateToProducts }) => {
  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-black text-xl">No invoice data available</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-300 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Invoice</h1>
          <button
            onClick={onNavigateToProducts}
            className="px-4 py-2 bg-black text-white hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white border border-gray-300 p-8">
          {/* Invoice Header */}
          <div className="border-b border-gray-300 pb-6 mb-6">
            <h1 className="text-3xl font-bold text-black mb-2">INVOICE</h1>
            <div className="text-sm text-gray-600">
              <p>Date: {invoiceData.timestamp}</p>
              <p>GST Number: {invoiceData.Gst}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-black mb-4">Items Purchased:</h2>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left text-black">Item</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-black">Price</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-black">Quantity</th>
                    <th className="border border-gray-300 px-4 py-2 text-left text-black">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-300">
                      <td className="border border-gray-300 px-4 py-2 text-black">{item.title}</td>
                      <td className="border border-gray-300 px-4 py-2 text-black">${item.price}</td>
                      <td className="border border-gray-300 px-4 py-2 text-black">{item.qty}</td>
                      <td className="border border-gray-300 px-4 py-2 text-black">${item.subtotal?.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-gray-300 pt-6">
            <div className="flex justify-end">
              <div className="text-right">
                <div className="text-2xl font-bold text-black">
                  Total Amount: ${invoiceData.total?.toFixed(2)}
                </div>
                <div className="text-sm text-green-600 mt-2">
                  ✓ Payment Successful
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 pt-6 border-t border-gray-300">
            <p className="text-sm text-gray-600">Thank you for your purchase!</p>
          </div>
        </div>

        {/* Continue Shopping Button */}
        <div className="text-center mt-6">
          <button
            onClick={onNavigateToProducts}
            className="px-6 py-3 bg-black text-white hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </main>
    </div>
  );
};

export default Invoice;