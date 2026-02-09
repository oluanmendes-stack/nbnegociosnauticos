import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";
import {
  AlertCircle,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  FileText,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { register, loading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
    password: "",
    confirmPassword: "",
    address: {
      street: "",
      number: "",
      complement: "",
      city: "",
      state: "",
      zipCode: "",
    },
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [addressField]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const formatCPF = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 11) {
      return cleaned
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return cleaned;
  };

  const validateCPF = (cpf: string) => {
    const cleanedCPF = cpf.replace(/\D/g, "");
    if (cleanedCPF.length !== 11) {
      return false;
    }
    // Simple CPF validation (Brazilian format)
    if (/^(\d)\1{10}$/.test(cleanedCPF)) {
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Validation
      if (!formData.name || !formData.email || !formData.password) {
        setError("Por favor, preencha todos os campos obrigatórios.");
        return;
      }

      if (!validateCPF(formData.cpf)) {
        setError("CPF inválido. Verifique o formato.");
        return;
      }

      if (
        !formData.address.street ||
        !formData.address.number ||
        !formData.address.city ||
        !formData.address.state ||
        !formData.address.zipCode
      ) {
        setError("Por favor, preencha todos os campos de endereço.");
        return;
      }

      if (formData.password.length < 6) {
        setError("Senha deve ter pelo menos 6 caracteres.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("As senhas não correspondem.");
        return;
      }

      if (!acceptTerms) {
        setError("Você deve aceitar os termos de serviço.");
        return;
      }

      await register(
        formData.email,
        formData.name,
        formData.password,
        formData.cpf.replace(/\D/g, ""),
        formData.address,
        formData.phone || undefined,
      );
      navigate("/");
    } catch (err) {
      setError("Erro ao criar conta. Tente novamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin">
            <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full" />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cadastrar</h1>
            <p className="text-gray-600">Crie sua conta NB Negocios Nauticos</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 max-h-[70vh] overflow-y-auto pr-2"
          >
            {/* Name */}
            <div>
              <Label
                htmlFor="name"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Nome Completo
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="João Silva"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Label
                htmlFor="email"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* CPF */}
            <div>
              <Label
                htmlFor="cpf"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                CPF
              </Label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="cpf"
                  name="cpf"
                  type="text"
                  value={formatCPF(formData.cpf)}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, "");
                    setFormData((prev) => ({ ...prev, cpf: cleaned }));
                  }}
                  placeholder="000.000.000-00"
                  className="pl-10"
                  required
                  maxLength={14}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <Label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Telefone (Opcional)
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(92) 99999-9999"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Address Section */}
            <div className="pt-2 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Endereço
              </h3>

              {/* Street */}
              <div className="mb-3">
                <Label
                  htmlFor="address.street"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Rua
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    id="address.street"
                    name="address.street"
                    type="text"
                    value={formData.address.street}
                    onChange={handleChange}
                    placeholder="Rua das Flores"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Number and Complement */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <Label
                    htmlFor="address.number"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Número
                  </Label>
                  <Input
                    id="address.number"
                    name="address.number"
                    type="text"
                    value={formData.address.number}
                    onChange={handleChange}
                    placeholder="123"
                    required
                  />
                </div>
                <div>
                  <Label
                    htmlFor="address.complement"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Complemento
                  </Label>
                  <Input
                    id="address.complement"
                    name="address.complement"
                    type="text"
                    value={formData.address.complement}
                    onChange={handleChange}
                    placeholder="Apto 45"
                  />
                </div>
              </div>

              {/* City and State */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <Label
                    htmlFor="address.city"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Cidade
                  </Label>
                  <Input
                    id="address.city"
                    name="address.city"
                    type="text"
                    value={formData.address.city}
                    onChange={handleChange}
                    placeholder="Manaus"
                    required
                  />
                </div>
                <div>
                  <Label
                    htmlFor="address.state"
                    className="block text-sm font-medium text-gray-900 mb-2"
                  >
                    Estado
                  </Label>
                  <Input
                    id="address.state"
                    name="address.state"
                    type="text"
                    value={formData.address.state}
                    onChange={handleChange}
                    placeholder="AM"
                    maxLength={2}
                    required
                  />
                </div>
              </div>

              {/* ZIP Code */}
              <div className="mb-3">
                <Label
                  htmlFor="address.zipCode"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  CEP
                </Label>
                <Input
                  id="address.zipCode"
                  name="address.zipCode"
                  type="text"
                  value={formData.address.zipCode}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, "");
                    if (cleaned.length <= 8) {
                      setFormData((prev) => ({
                        ...prev,
                        address: { ...prev.address, zipCode: cleaned },
                      }));
                    }
                  }}
                  placeholder="69000-000"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <Label
                htmlFor="password"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <Label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Confirmar Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Accept Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="w-4 h-4 mt-1 rounded border-gray-300"
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                Aceito os{" "}
                <a href="#" className="text-blue-600 hover:text-blue-900">
                  termos de serviço
                </a>{" "}
                e a{" "}
                <a href="#" className="text-blue-600 hover:text-blue-900">
                  política de privacidade
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold h-12"
            >
              {loading ? "Criando conta..." : "Criar Conta"}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-gray-500 text-sm">ou</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Login Link */}
          <p className="text-center text-gray-600">
            Já tem uma conta?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-900 font-medium"
            >
              Faça login
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  );
}
