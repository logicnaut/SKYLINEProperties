import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const schema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Please share more about your requirements"),
});

const LeadForm = ({ title = "Inquire About Excellence", subtitle = "Private Consultation" }) => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data) => {
    // Simulate API call
    console.log("Form Data:", data);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="bg-navy-900 p-8 md:p-12 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="fill-gold-500"><circle cx="50" cy="50" r="50" /></svg>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mb-8">
              <span className="text-gold-500 uppercase tracking-widest text-[10px] font-bold block mb-2">{subtitle}</span>
              <h2 className="text-white text-3xl font-serif">{title}</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Full Name</label>
                  <input
                    {...register("fullName")}
                    className={`w-full bg-slate-800/50 border ${errors.fullName ? 'border-red-500' : 'border-slate-700'} text-white px-4 py-3 focus:border-gold-500 outline-none transition-all`}
                    placeholder="Enter full name"
                  />
                  {errors.fullName && <p className="text-red-400 text-[10px] mt-1 uppercase font-bold">{errors.fullName.message}</p>}
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Email Address</label>
                  <input
                    {...register("email")}
                    className={`w-full bg-slate-800/50 border ${errors.email ? 'border-red-500' : 'border-slate-700'} text-white px-4 py-3 focus:border-gold-500 outline-none transition-all`}
                    placeholder="email@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-[10px] mt-1 uppercase font-bold">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Phone Number</label>
                  <input
                    {...register("phone")}
                    className={`w-full bg-slate-800/50 border ${errors.phone ? 'border-red-500' : 'border-slate-700'} text-white px-4 py-3 focus:border-gold-500 outline-none transition-all`}
                    placeholder="+1 (555) 000-0000"
                  />
                  {errors.phone && <p className="text-red-400 text-[10px] mt-1 uppercase font-bold">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Investment Range</label>
                  <select
                    {...register("budget")}
                    className="w-full bg-slate-800/50 border border-slate-700 text-white px-4 py-3 focus:border-gold-500 outline-none transition-all appearance-none"
                  >
                    <option value="">Select Range</option>
                    <option value="2-5M">$2.0M - $5.0M</option>
                    <option value="5-10M">$5.0M - $10.0M</option>
                    <option value="10M+">$10.0M +</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-2">Preferred Property Details</label>
                <textarea
                  {...register("message")}
                  rows="4"
                  className={`w-full bg-slate-800/50 border ${errors.message ? 'border-red-500' : 'border-slate-700'} text-white px-4 py-3 focus:border-gold-500 outline-none transition-all`}
                  placeholder="Tell us about what you are looking for..."
                ></textarea>
                {errors.message && <p className="text-red-400 text-[10px] mt-1 uppercase font-bold">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="luxury-btn w-full justify-center group disabled:opacity-50"
              >
                {isSubmitting ? "Transmitting..." : "Schedule Viewing"}
                {!isSubmitting && <Send className="w-4 h-4" />}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={40} className="text-white" />
            </div>
            <h3 className="text-3xl font-serif text-white mb-4">Request Received</h3>
            <p className="text-slate-400 max-w-sm">
              Our Senior Concierge will contact you within 2 hours to arrange a private tour and review property documentation.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="mt-8 text-gold-500 uppercase tracking-widest text-xs font-bold border-b border-gold-500 pb-1"
            >
              Send Another Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LeadForm;
