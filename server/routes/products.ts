import { RequestHandler } from "express";
import { Boat, CreateBoatRequest, UpdateBoatRequest, AdminResponse, BoatResponse } from "@shared/api";

// In-memory storage for products (in production, this would be a database)
// Initialize with empty array - in real app, would load from DB
let productsStore: Boat[] = [];

// Initialize with mock data on first run
let initialized = false;

export const initializeProducts = (mockBoats: Boat[]) => {
  if (!initialized) {
    productsStore = [...mockBoats];
    initialized = true;
  }
};

export const getAllProducts: RequestHandler = (req, res) => {
  res.json({ boats: productsStore });
};

export const createProduct: RequestHandler = (req, res) => {
  const isAdmin = (req as any).isAdmin;

  if (!isAdmin) {
    res.status(403).json({
      success: false,
      message: "Apenas administradores podem criar produtos",
    } as AdminResponse);
    return;
  }

  try {
    const boatData: CreateBoatRequest = req.body;

    // Validate required fields
    if (
      !boatData.title ||
      !boatData.price ||
      !boatData.description ||
      !boatData.category ||
      !boatData.mainImage
    ) {
      res.status(400).json({
        success: false,
        message: "Campos obrigatórios faltando",
      } as AdminResponse);
      return;
    }

    const newBoat: Boat = {
      id: Math.random().toString(36).substr(2, 9),
      title: boatData.title,
      price: boatData.price,
      description: boatData.description,
      category: boatData.category,
      mainImage: boatData.mainImage,
      galleryImages: boatData.galleryImages || [boatData.mainImage],
      galleryVideos: boatData.galleryVideos,
      specifications: boatData.specifications,
      highlights: boatData.highlights || [],
      isDocumented: boatData.isDocumented || false,
      seller: boatData.seller,
      createdAt: new Date().toISOString(),
      status: "disponivel",
      questions: [],
    };

    productsStore.push(newBoat);

    res.status(201).json({
      boat: newBoat,
    } as BoatResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao criar produto",
    } as AdminResponse);
  }
};

export const updateProduct: RequestHandler = (req, res) => {
  const isAdmin = (req as any).isAdmin;

  if (!isAdmin) {
    res.status(403).json({
      success: false,
      message: "Apenas administradores podem atualizar produtos",
    } as AdminResponse);
    return;
  }

  try {
    const { id } = req.params;
    const updates: UpdateBoatRequest = req.body;

    const boatIndex = productsStore.findIndex((b) => b.id === id);

    if (boatIndex === -1) {
      res.status(404).json({
        success: false,
        message: "Produto não encontrado",
      } as AdminResponse);
      return;
    }

    const updatedBoat: Boat = {
      ...productsStore[boatIndex],
      ...updates,
      id: productsStore[boatIndex].id, // Keep original ID
      createdAt: productsStore[boatIndex].createdAt, // Keep original creation date
    };

    productsStore[boatIndex] = updatedBoat;

    res.json({
      boat: updatedBoat,
    } as BoatResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao atualizar produto",
    } as AdminResponse);
  }
};

export const deleteProduct: RequestHandler = (req, res) => {
  const isAdmin = (req as any).isAdmin;

  if (!isAdmin) {
    res.status(403).json({
      success: false,
      message: "Apenas administradores podem deletar produtos",
    } as AdminResponse);
    return;
  }

  try {
    const { id } = req.params;

    const boatIndex = productsStore.findIndex((b) => b.id === id);

    if (boatIndex === -1) {
      res.status(404).json({
        success: false,
        message: "Produto não encontrado",
      } as AdminResponse);
      return;
    }

    const deletedBoat = productsStore[boatIndex];
    productsStore.splice(boatIndex, 1);

    res.json({
      success: true,
      message: "Produto deletado com sucesso",
      boat: deletedBoat,
    } as BoatResponse & AdminResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao deletar produto",
    } as AdminResponse);
  }
};

export const getProductsStore = () => productsStore;
export const setProductsStore = (boats: Boat[]) => {
  productsStore = [...boats];
  initialized = true;
};
