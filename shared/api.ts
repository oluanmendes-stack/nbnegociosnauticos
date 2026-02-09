/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Admin product management responses
 */
export interface CreateBoatRequest {
  title: string;
  price: number;
  description: string;
  category: Boat["category"];
  mainImage: string;
  galleryImages: string[];
  galleryVideos?: string[];
  specifications: BoatSpecifications;
  highlights: BoatHighlight[];
  isDocumented: boolean;
  seller: {
    name: string;
    phone: string;
    whatsapp: string;
  };
}

export interface UpdateBoatRequest extends Partial<CreateBoatRequest> {}

export interface BoatResponse {
  boat: Boat;
}

export interface AdminResponse {
  success: boolean;
  message: string;
}

/**
 * Boat specifications and details
 */
export interface BoatSpecifications {
  motorType: string; // e.g., "MWM", "Cummins"
  horsepower: number;
  reversor: string;
  length: number; // meters
  width: number; // Boca/Largura in meters
  draft: number; // Calado in meters
  passengerCapacity: number;
  crewCapacity: number;
  hullMaterial: string; // "Alumínio", "Madeira", "Fibra"
  year: number;
  location: string;
  dddPhone?: string;
}

/**
 * Highlight tags for boats
 */
export interface BoatHighlight {
  id: string;
  label: string; // e.g., "Documentado", "Com Ar-condicionado", "Aceita trocas"
}

/**
 * Boat product listing
 */
export interface Boat {
  id: string;
  title: string; // e.g., "B/M Poderoso - 200 Passageiros"
  price: number;
  description: string;
  category:
    | "barcos"
    | "lanchas"
    | "ferrybolte"
    | "balsas"
    | "expressos"
    | "rebocador"
    | "petroleiro"
    | "bajara"
    | "motores"
    | "reversor"
    | "maquinas-pesadas"
    | "caminhoes"
    | "pecas-maritimo"
    | "pecas-maquinario";
  mainImage: string;
  galleryImages: string[];
  galleryVideos?: string[]; // Optional video gallery
  specifications: BoatSpecifications;
  highlights: BoatHighlight[];
  isDocumented: boolean;
  seller: {
    name: string;
    phone: string;
    whatsapp: string;
  };
  createdAt: string;
  status: "disponivel" | "negociacao" | "vendido";
  questions: BoatQuestion[];
}

/**
 * Q&A for boats
 */
export interface BoatQuestion {
  id: string;
  userId: string;
  userName: string;
  question: string;
  answer?: string;
  answeredBy?: string;
  createdAt: string;
  answeredAt?: string;
}

/**
 * Seller/Vendor dashboard data
 */
export interface VendorListing {
  id: string;
  boatId: string;
  title: string;
  views: number;
  leads: number;
  status: "disponivel" | "negociacao" | "vendido";
  price: number;
  createdAt: string;
}

/**
 * Filter options for listing page
 */
export interface ListingFilters {
  motorTypes?: string[];
  horsepower?: { min: number; max: number };
  passengerCapacity?: { min: number; max: number };
  length?: { min: number; max: number };
  hullMaterials?: string[];
  location?: string;
  priceRange?: { min: number; max: number };
}

/**
 * User registration and profile data
 */
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  cpf: string;
  address: {
    street: string;
    number: string;
    complement?: string;
    city: string;
    state: string;
    zipCode: string;
  };
  createdAt: string;
  isAdmin?: boolean;
}

/**
 * Order status enum
 */
export type OrderStatus =
  | "pendente"
  | "confirmado"
  | "processando"
  | "enviado"
  | "entregue"
  | "cancelado";

/**
 * Order item (boat/product)
 */
export interface OrderItem {
  id: string;
  boatId: string;
  title: string;
  price: number;
  quantity: number;
}

/**
 * User order/purchase record
 */
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  notes?: string;
}
