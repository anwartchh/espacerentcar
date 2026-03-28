import { useState } from "react";
import { useApp } from "../context/AppContext";
import { SITE_NAME, SITE_EMAIL_ADMIN } from "../constants/brand";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Car, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

const LoginPage = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) { toast.error("Veuillez entrer votre e-mail"); return; }
    if (login(email, password)) {
      toast.success("Bienvenue !");
      navigate("/");
    } else {
      toast.error(
        `Les identifiants sont invalides. Essayez ${SITE_EMAIL_ADMIN} ou james@example.com`
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-20">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 h-12 w-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Car className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">Bienvenue</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Connectez-vous à votre compte {SITE_NAME}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 space-y-4 shadow-sm">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.com" className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
            </div>
          </div>
          <button type="submit" className="w-full gradient-primary rounded-xl py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:shadow-md transition-all">
            Se connecter
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Pas encore de compte ? <Link to="/register" className="text-primary font-medium hover:underline">S'inscrire</Link>
          </p>
          <div className="rounded-xl bg-secondary p-3 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">Comptes de démonstration:</p>
            <p>Admin: {SITE_EMAIL_ADMIN}</p>
            <p>Utilisateur: james@example.com</p>
            <p className="mt-1 italic">Tout mot de passe fonctionne</p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
