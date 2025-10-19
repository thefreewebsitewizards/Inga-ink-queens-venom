import React, { useState } from 'react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription logic here
    console.log('Newsletter subscription:', email);
  };

  return (
    <section className="my-20 p-4">
      <div className="bg-accent-light dark:bg-accent-dark p-8 lg:p-12 text-center flex flex-col items-center gap-4">
        <h2 className="text-4xl font-display font-bold text-text-light dark:text-text-dark">
          Join the Queen's Circle
        </h2>
        <p className="text-text-light/80 dark:text-text-dark/80 max-w-lg text-lg">
          Subscribe for exclusive access to new collections, secret sales, and stories from the palace.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mt-6">
          <input 
            className="form-input flex-grow w-full min-w-0 resize-none overflow-hidden text-text-light dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50 border border-transparent bg-background-light dark:bg-[#332a1a] h-14 placeholder:text-text-light/60 dark:placeholder:text-text-dark/60 px-5 text-base" 
            placeholder="Enter your email address" 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button 
            type="submit"
            className="flex-shrink-0 flex items-center justify-center h-14 px-8 bg-primary text-text-light text-base font-bold hover:bg-primary/90 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;