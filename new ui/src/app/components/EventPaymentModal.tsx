import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Lock, Check, Calendar, MapPin, Users, DollarSign } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  price?: number;
  image: string;
}

interface EventPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
}

export function EventPaymentModal({ isOpen, onClose, event }: EventPaymentModalProps) {
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [email, setEmail] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  if (!event) return null;

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value));
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    if (value.length <= 5) {
      setExpiryDate(value);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 3 && /^\d*$/.test(value)) {
      setCvv(value);
    }
  };

  const handlePayment = () => {
    if (cardNumber.replace(/\s/g, '').length === 16 && cardName && expiryDate.length === 5 && cvv.length === 3) {
      setStep('success');
      setTimeout(() => {
        onClose();
        setStep('info');
        setCardNumber('');
        setCardName('');
        setExpiryDate('');
        setCvv('');
        setEmail('');
        setAcceptTerms(false);
      }, 3000);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep('info');
      setCardNumber('');
      setCardName('');
      setExpiryDate('');
      setCvv('');
      setEmail('');
      setAcceptTerms(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card border border-border rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-border bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Event Registration</h2>
                  <p className="text-sm text-muted-foreground">Complete your payment to attend</p>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[600px] overflow-y-auto">
              {/* Step: Event Info */}
              {step === 'info' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Event Summary */}
                  <div className="bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20 rounded-xl p-4 border border-border">
                    <h3 className="font-bold text-lg mb-3">{event.title}</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-purple-600" />
                        <div>
                          <div className="text-muted-foreground">Date & Time</div>
                          <div className="font-semibold">{event.date} • {event.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-amber-600" />
                        <div>
                          <div className="text-muted-foreground">Location</div>
                          <div className="font-semibold">{event.location}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-purple-600" />
                        <div>
                          <div className="text-muted-foreground">Attendees</div>
                          <div className="font-semibold">{event.attendees} registered</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-amber-600" />
                        <div>
                          <div className="text-muted-foreground">Price</div>
                          <div className="font-semibold text-lg text-purple-600">${event.price}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Email */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <p className="text-xs text-muted-foreground mt-1">We'll send your ticket to this email</p>
                  </div>

                  {/* Terms */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-1 w-4 h-4 text-purple-600 border-border rounded focus:ring-purple-500"
                    />
                    <span className="text-sm text-muted-foreground">
                      I agree to the event terms and conditions, cancellation policy, and understand that tickets are non-refundable.
                    </span>
                  </label>

                  {/* Proceed Button */}
                  <button
                    onClick={() => setStep('payment')}
                    disabled={!email || !acceptTerms}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Proceed to Payment
                  </button>
                </motion.div>
              )}

              {/* Step: Payment */}
              {step === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Payment Summary */}
                  <div className="flex items-center justify-between p-4 bg-muted rounded-xl">
                    <span className="font-semibold">Total Amount</span>
                    <span className="text-2xl font-bold text-purple-600">${event.price}</span>
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 pl-12 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Card Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={handleExpiryChange}
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">CVV</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={cvv}
                          onChange={handleCvvChange}
                          placeholder="123"
                          className="w-full px-4 py-3 pl-12 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <Lock className="w-4 h-4 text-green-600" />
                    <p className="text-xs text-green-700 dark:text-green-400">
                      Your payment information is encrypted and secure
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('info')}
                      className="flex-1 px-6 py-3 bg-muted text-foreground rounded-xl font-semibold hover:bg-muted/80 transition-all"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePayment}
                      disabled={
                        cardNumber.replace(/\s/g, '').length !== 16 ||
                        !cardName ||
                        expiryDate.length !== 5 ||
                        cvv.length !== 3
                      }
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-amber-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Lock className="w-4 h-4" />
                      Pay ${event.price}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step: Success */}
              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-10 h-10 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Registration Successful! 🎉</h3>
                    <p className="text-muted-foreground">
                      Your ticket has been sent to <span className="font-semibold text-purple-600">{email}</span>
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-amber-50 dark:from-purple-950/20 dark:to-amber-950/20 rounded-xl p-4 border border-border">
                    <p className="text-sm text-muted-foreground mb-2">You're registered for:</p>
                    <p className="font-bold text-lg">{event.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{event.date} • {event.time}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    This window will close automatically...
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
