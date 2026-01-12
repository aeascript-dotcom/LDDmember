import React from 'react';
import { Ticket as TicketIcon, QrCode } from 'lucide-react';
import { Ticket } from '../../types';

interface WalletProps {
    tickets: Ticket[];
}

const Wallet = ({ tickets }: WalletProps) => {
    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <TicketIcon className="text-pink-500" />
                Digital Wallet
            </h2>

            {tickets.length === 0 ? (
                <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 text-center text-gray-500">
                    No active tickets found.
                </div>
            ) : (
                tickets.map(ticket => (
                    <div key={ticket.id} className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-2xl p-0 overflow-hidden relative">
                        {/* Decorative side strip */}
                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-pink-500"></div>

                        <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-white mb-2">{ticket.eventName}</h3>
                                <div className="space-y-1 text-sm text-gray-400">
                                    <p><span className="text-gray-500">Date:</span> {ticket.date}</p>
                                    <p><span className="text-gray-500">Venue:</span> {ticket.venue}</p>
                                    <p><span className="text-gray-500">Seat:</span> <span className="text-pink-400 font-bold">{ticket.seat}</span></p>
                                </div>
                            </div>

                            <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center gap-2">
                                <QrCode size={100} className="text-black" />
                                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Scan to Enter</span>
                            </div>
                        </div>

                        {/* Perforation effect */}
                        <div className="absolute -left-2 top-1/2 w-4 h-4 bg-black rounded-full"></div>
                        <div className="absolute -right-2 top-1/2 w-4 h-4 bg-black rounded-full"></div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Wallet;
