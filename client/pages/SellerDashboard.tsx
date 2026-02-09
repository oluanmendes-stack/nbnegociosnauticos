import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockBoats } from "@/lib/mock-data";
import { Eye, MessageSquare, Edit, Trash2, Plus } from "lucide-react";
import { VendorListing } from "@shared/api";

// Mock vendor listings
const mockVendorListings: VendorListing[] = mockBoats.map((boat) => ({
  id: boat.id,
  boatId: boat.id,
  title: boat.title,
  views: Math.floor(Math.random() * 500) + 50,
  leads: Math.floor(Math.random() * 20) + 1,
  status: boat.status,
  price: boat.price,
  createdAt: boat.createdAt,
}));

export default function SellerDashboard() {
  const [listings, setListings] = useState<VendorListing[]>(mockVendorListings);
  const [filter, setFilter] = useState<
    "todos" | "disponivel" | "negociacao" | "vendido"
  >("todos");

  const filteredListings = listings.filter((listing) => {
    if (filter === "todos") return true;
    return listing.status === filter;
  });

  const handleStatusChange = (
    listingId: string,
    newStatus: VendorListing["status"],
  ) => {
    setListings((prev) =>
      prev.map((listing) =>
        listing.id === listingId ? { ...listing, status: newStatus } : listing,
      ),
    );
  };

  const handleDelete = (listingId: string) => {
    if (confirm("Tem certeza que deseja deletar este anúncio?")) {
      setListings((prev) => prev.filter((listing) => listing.id !== listingId));
    }
  };

  // Calculate stats
  const totalViews = listings.reduce((sum, listing) => sum + listing.views, 0);
  const totalLeads = listings.reduce((sum, listing) => sum + listing.leads, 0);
  const activeListings = listings.filter(
    (l) => l.status === "disponivel",
  ).length;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard do Vendedor
            </h1>
            <p className="text-gray-600 mt-1">
              Gerencie seus anúncios de embarcações
            </p>
          </div>
          <Button className="bg-blue-900 hover:bg-blue-800 text-white font-semibold">
            <Plus className="w-5 h-5 mr-2" />
            Novo Anúncio
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm mb-2">Anúncios Ativos</p>
            <p className="text-3xl font-bold text-blue-900">{activeListings}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm mb-2">Total de Visualizações</p>
            <p className="text-3xl font-bold text-blue-900">{totalViews}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm mb-2">Total de Leads</p>
            <p className="text-3xl font-bold text-blue-900">{totalLeads}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-gray-600 text-sm mb-2">Taxa de Conversão</p>
            <p className="text-3xl font-bold text-blue-900">
              {totalViews > 0
                ? ((totalLeads / totalViews) * 100).toFixed(1)
                : 0}
              %
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6 flex gap-2 flex-wrap">
          {[
            { value: "todos" as const, label: "Todos" },
            { value: "disponivel" as const, label: "Disponíveis" },
            { value: "negociacao" as const, label: "Em Negociação" },
            { value: "vendido" as const, label: "Vendidos" },
          ].map((tab) => (
            <Button
              key={tab.value}
              variant={filter === tab.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(tab.value)}
              className={filter === tab.value ? "bg-blue-900 text-white" : ""}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Listings Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Anúncio
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Preço
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                    Visualizações
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                    Leads
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredListings.map((listing) => (
                  <tr
                    key={listing.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {listing.title}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(listing.createdAt).toLocaleDateString(
                          "pt-BR",
                        )}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">
                        R${" "}
                        {listing.price.toLocaleString("pt-BR", {
                          minimumFractionDigits: 0,
                        })}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Eye className="w-4 h-4 text-gray-500" />
                        <span className="font-medium text-gray-900">
                          {listing.views}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <MessageSquare className="w-4 h-4 text-gray-500" />
                        <span className="font-medium text-gray-900">
                          {listing.leads}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={listing.status}
                        onChange={(e) =>
                          handleStatusChange(
                            listing.id,
                            e.target.value as VendorListing["status"],
                          )
                        }
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-900"
                      >
                        <option value="disponivel">Disponível</option>
                        <option value="negociacao">Em Negociação</option>
                        <option value="vendido">Vendido</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(listing.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Deletar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredListings.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center mt-4">
            <p className="text-gray-600">
              Nenhum anúncio encontrado nesta categoria.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
