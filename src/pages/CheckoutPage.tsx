/**
 * Checkout — The Wizard Music Academy
 * Full viewport, navy/gold, steps y cards responsive
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store';
import { Button, Input, Card } from '../components/ui';
import { useForm } from '../hooks';
import type { ShippingAddress } from '../types';

const INITIAL_SHIPPING: ShippingAddress = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
};

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, isLoading } = useCartStore();
  const [step, setStep] = useState<'shipping' | 'billing' | 'payment'>('shipping');
  const [sameAsShipping, setSameAsShipping] = useState(true);

  const shippingForm = useForm<ShippingAddress>(INITIAL_SHIPPING);
  const billingForm = useForm<ShippingAddress>(INITIAL_SHIPPING);

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });

  if (!cart || cart.items.length === 0) {
    return (
      <main className="w-full min-h-[80vh] bg-[var(--navy-900)] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--white)] mb-4">Tu carrito está vacío</h1>
          <Button
            variant="primary"
            onClick={() => navigate('/shop')}
            className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]"
          >
            Volver a la Tienda
          </Button>
        </div>
      </main>
    );
  }

  const handleNextStep = () => {
    if (step === 'shipping') setStep('billing');
    else if (step === 'billing') setStep('payment');
  };

  const handlePrevStep = () => {
    if (step === 'payment') setStep('billing');
    else if (step === 'billing') setStep('shipping');
  };

  const handleSubmit = async () => {
    console.log('Procesando pago...');
  };

  const steps = [
    { key: 'shipping' as const, label: 'Envío' },
    { key: 'billing' as const, label: 'Facturación' },
    { key: 'payment' as const, label: 'Pago' },
  ];

  return (
    <main className="w-full min-h-screen bg-[var(--navy-900)] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--gold)] uppercase tracking-tight mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <div className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-8">
              {steps.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setStep(s.key)}
                  className={`flex-1 p-4 rounded-xl text-left transition ${
                    step === s.key
                      ? 'bg-[var(--gold)] text-[var(--navy-950)] font-bold'
                      : 'bg-[var(--navy-800)]/60 border border-[var(--gold-muted)]/20 text-[var(--gray-light)] hover:border-[var(--gold)]/40'
                  }`}
                >
                  <span className="text-sm font-semibold">{i + 1}. {s.label}</span>
                </button>
              ))}
            </div>

            {step === 'shipping' && (
              <Card padding="lg" variant="dark" className="mb-6">
                <h2 className="text-xl font-bold text-[var(--white)] mb-6">Dirección de Envío</h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <Input variant="dark" label="Nombre" name="firstName" placeholder="John" value={shippingForm.values.firstName} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Apellido" name="lastName" placeholder="Doe" value={shippingForm.values.lastName} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Email" name="email" type="email" placeholder="john@example.com" value={shippingForm.values.email} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Teléfono" name="phone" placeholder="+1 (555) 000-0000" value={shippingForm.values.phone} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Calle" name="street" placeholder="123 Main St" value={shippingForm.values.street} onChange={shippingForm.handleChange} className="sm:col-span-2" required />
                  <Input variant="dark" label="Ciudad" name="city" placeholder="New York" value={shippingForm.values.city} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Estado/Provincia" name="state" placeholder="NY" value={shippingForm.values.state} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="Código Postal" name="zipCode" placeholder="10001" value={shippingForm.values.zipCode} onChange={shippingForm.handleChange} required />
                  <Input variant="dark" label="País" name="country" placeholder="United States" value={shippingForm.values.country} onChange={shippingForm.handleChange} required />
                </div>
                <div className="flex flex-col-reverse sm:flex-row gap-4 justify-between">
                  <Button variant="outline" onClick={() => navigate('/cart')} className="border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10">
                    Volver
                  </Button>
                  <Button variant="primary" onClick={handleNextStep} className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]">
                    Continuar a Facturación
                  </Button>
                </div>
              </Card>
            )}

            {step === 'billing' && (
              <Card padding="lg" variant="dark" className="mb-6">
                <h2 className="text-xl font-bold text-[var(--white)] mb-6">Dirección de Facturación</h2>
                <label className="flex items-center gap-2 mb-6 cursor-pointer text-[var(--gray-light)]">
                  <input type="checkbox" checked={sameAsShipping} onChange={(e) => setSameAsShipping(e.target.checked)} className="rounded border-[var(--gold-muted)] text-[var(--gold)]" />
                  <span className="font-semibold">Usar la misma dirección de envío</span>
                </label>
                {!sameAsShipping && (
                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <Input variant="dark" label="Nombre" name="firstName" placeholder="John" value={billingForm.values.firstName} onChange={billingForm.handleChange} />
                    <Input variant="dark" label="Apellido" name="lastName" placeholder="Doe" value={billingForm.values.lastName} onChange={billingForm.handleChange} />
                  </div>
                )}
                <div className="flex flex-col-reverse sm:flex-row gap-4 justify-between">
                  <Button variant="outline" onClick={handlePrevStep} className="border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10">Atrás</Button>
                  <Button variant="primary" onClick={handleNextStep} className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]">Continuar al Pago</Button>
                </div>
              </Card>
            )}

            {step === 'payment' && (
              <Card padding="lg" variant="dark" className="mb-6">
                <h2 className="text-xl font-bold text-[var(--white)] mb-6">Información de Pago</h2>
                <div className="grid gap-4 mb-6">
                  <Input variant="dark" label="Nombre en la Tarjeta" placeholder="John Doe" value={paymentData.cardName} onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })} />
                  <Input variant="dark" label="Número de Tarjeta" placeholder="4532 1234 5678 9010" value={paymentData.cardNumber} onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input variant="dark" label="Fecha de Vencimiento" placeholder="MM/YY" value={paymentData.expiryDate} onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })} />
                    <Input variant="dark" label="CVV" placeholder="123" value={paymentData.cvv} onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })} />
                  </div>
                </div>
                <div className="flex flex-col-reverse sm:flex-row gap-4 justify-between">
                  <Button variant="outline" onClick={handlePrevStep} className="border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)]/10">Atrás</Button>
                  <Button variant="primary" loading={isLoading} onClick={handleSubmit} className="bg-[var(--gold)] text-[var(--navy-950)] hover:bg-[var(--gold-light)]">Completar Compra</Button>
                </div>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card padding="lg" variant="dark" className="sticky top-24">
              <h2 className="font-bold text-lg text-[var(--white)] mb-4">Resumen del Pedido</h2>
              <div className="space-y-3 mb-6 border-b border-[var(--gold-muted)]/20 pb-6">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-semibold text-[var(--white)] line-clamp-1">{item.product.title}</p>
                      <p className="text-[var(--gray-muted)]">x{item.quantity}</p>
                    </div>
                    <p className="font-semibold text-[var(--gold)]">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm mb-4 text-[var(--gray-muted)]">
                <div className="flex justify-between"><span>Subtotal</span><span>${cart.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Impuesto</span><span>${cart.tax.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Envío</span><span>${cart.shipping?.toFixed(2) ?? '—'}</span></div>
              </div>
              <div className="border-t border-[var(--gold-muted)]/20 pt-4 flex justify-between font-bold text-lg text-[var(--white)]">
                <span>Total</span>
                <span className="text-[var(--gold)]">${cart.total.toFixed(2)}</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};
