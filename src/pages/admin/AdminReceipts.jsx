import React, { useState, useEffect } from 'react';
import { Receipt, Search, Printer, Download, Eye, X, Dumbbell, CheckCircle2 } from 'lucide-react';
import { adminApiService } from '../../services/adminApi';

export default function AdminReceipts() {
  const [receipts, setReceipts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  useEffect(() => {
    adminApiService.fetchReceipts().then(data => {
      setReceipts(data);
      setIsLoading(false);
    });
  }, []);

  const filtered = receipts.filter(r => 
    !searchQuery || 
    r.member.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.txId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#22C55E]/30 border-t-[#22C55E] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 text-left animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/5">
        <div>
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-white">Receipts System</h2>
          <p className="font-sans text-xs text-white/30 mt-1 tracking-wide">Generate & print official SAI FITNESS payment receipts</p>
        </div>
      </div>

      {/* Filter */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by receipt number, transaction ID, or member..."
          className="w-full pl-9 pr-4 py-2.5 bg-[#111111] border border-white/5 focus:border-[#22C55E]/50 outline-none font-sans text-xs text-white rounded-lg placeholder:text-white/20"
        />
      </div>

      {/* Table */}
      <div className="bg-[#111111] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Receipt No.', 'Member', 'Plan', 'Amount', 'Date', 'Payment Method', 'Action'].map(h => (
                  <th key={h} className="text-left px-5 py-3 font-sans text-[10px] uppercase tracking-wider text-white/25 font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((rc, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5 font-sans text-xs font-semibold text-[#22C55E]">{rc.id}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white font-medium">{rc.member}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/50">{rc.plan}</td>
                  <td className="px-5 py-3.5 font-sans text-xs font-bold text-white">₹{rc.amount}</td>
                  <td className="px-5 py-3.5 font-sans text-xs text-white/30">{rc.date}</td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 text-white/40">{rc.method}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => setSelectedReceipt(rc)}
                      className="px-3 py-1.5 bg-[#22C55E]/10 hover:bg-[#22C55E]/20 text-[#22C55E] text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Receipt
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center font-sans text-xs text-white/20">No receipts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D0D0D] border border-[#22C55E]/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative text-left">
            
            {/* Modal Top Actions Bar */}
            <div className="bg-[#141414] px-6 py-3 border-b border-white/5 flex items-center justify-between">
              <span className="font-sans text-xs text-white/40 font-bold uppercase tracking-wider">OFFICIAL RECEIPT</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 bg-[#22C55E] text-black text-xs font-bold rounded-lg cursor-pointer flex items-center gap-1.5 hover:bg-[#16A34A] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" /> Print
                </button>
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="p-1.5 text-white/40 hover:text-white cursor-pointer rounded-lg hover:bg-white/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Content Area */}
            <div className="p-8 text-white font-sans" id="receipt-print-area">
              {/* Header Logo */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 border border-[#22C55E] bg-[#22C55E]/10 rounded-xl flex items-center justify-center text-[#22C55E]">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold tracking-widest uppercase">SAI FITNESS STUDIO</h2>
                    <span className="text-[10px] text-[#22C55E] tracking-[0.2em] uppercase font-bold block">Stronger You, Better You</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-white/30 block uppercase tracking-wider font-bold">RECEIPT NO</span>
                  <span className="text-xs font-mono font-bold text-[#22C55E]">{selectedReceipt.id}</span>
                </div>
              </div>

              {/* Gym Info & Contact */}
              <div className="py-4 border-b border-white/5 text-[11px] text-white/40 flex justify-between">
                <div>
                  <p className="font-semibold text-white/70">2/140, Konnur High Road</p>
                  <p>Otteri, Chennai - 600010</p>
                </div>
                <div className="text-right">
                  <p>Ph: 9940412124 / 7066066966</p>
                  <p>Date: {selectedReceipt.date}</p>
                </div>
              </div>

              {/* Payment Details Table */}
              <div className="py-6 space-y-3">
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Member Name:</span>
                  <span className="font-bold text-white">{selectedReceipt.member}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Member ID:</span>
                  <span className="font-mono text-white/80">{selectedReceipt.memberId}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Package Plan:</span>
                  <span className="font-semibold text-white">{selectedReceipt.plan}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Duration:</span>
                  <span className="text-white/80">{selectedReceipt.duration}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Validity Period:</span>
                  <span className="text-white/80">{selectedReceipt.startDate} to {selectedReceipt.expiryDate}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Assigned Trainer:</span>
                  <span className="text-white/80">{selectedReceipt.trainer}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5 text-xs">
                  <span className="text-white/40">Payment Mode:</span>
                  <span className="text-white/80">{selectedReceipt.method}</span>
                </div>
              </div>

              {/* Total Amount Box */}
              <div className="bg-[#141414] border border-[#22C55E]/20 rounded-xl p-4 flex items-center justify-between mt-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold block">Total Amount Paid</span>
                  <span className="text-2xl font-bold text-[#22C55E]">₹{selectedReceipt.amount}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#22C55E] text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" /> Paid & Verified
                </div>
              </div>

              {/* Footer Stamp / Note */}
              <div className="mt-8 text-center border-t border-white/5 pt-4 text-[10px] text-white/30">
                <p>Thank you for training with SAI FITNESS STUDIO!</p>
                <p className="mt-0.5">This is a computer-generated receipt. No physical signature required.</p>
              </div>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}
