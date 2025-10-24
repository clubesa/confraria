import React, { useState } from 'react';

export const RegistrationForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);
    setError('');

    const payload = {
      eventId: "1761304641730x466933089008353300",
      name: name,
      email: email,
      phoneNumber: phone,
    };

    try {
      const response = await fetch('https://n8n.injunior.com.br/webhook/eventos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('A resposta da rede não foi OK');
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error('Falha na inscrição:', err);
      setError('Ocorreu um erro ao enviar sua inscrição. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 sm:p-10 text-center border border-white">
        <h3 className="font-slab text-2xl sm:text-3xl font-bold text-brand-goiaba mb-4">Inscrição realizada!</h3>
        <p className="text-brand-chocolate text-lg">
          Obrigado, {name}! Em breve você receberá mais informações no seu e-mail.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 sm:p-10 border border-white">
      <h3 className="font-slab text-2xl sm:text-3xl font-bold text-brand-chocolate text-center mb-6">Garanta sua vaga</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-brand-chocolate text-left mb-2">
            Nome Completo
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-brand-creme rounded-lg focus:ring-2 focus:ring-brand-laranja focus:outline-none transition duration-200"
            placeholder="Seu nome"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-bold text-brand-chocolate text-left mb-2">
            E-mail
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-brand-creme rounded-lg focus:ring-2 focus:ring-brand-laranja focus:outline-none transition duration-200"
            placeholder="seu@email.com"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-brand-chocolate text-left mb-2">
            Telefone
          </label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-brand-creme rounded-lg focus:ring-2 focus:ring-brand-laranja focus:outline-none transition duration-200"
            placeholder="(XX) XXXXX-XXXX"
            disabled={isLoading}
          />
        </div>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-brand-goiaba text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-goiaba transform hover:scale-105 transition-all duration-300 shadow-md disabled:bg-brand-goiaba/60 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? 'Enviando...' : 'Inscrever-se'}
        </button>
      </form>
    </div>
  );
};