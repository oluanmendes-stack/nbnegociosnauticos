import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { ListingFilters } from "@shared/api";

const MOTOR_TYPES = ["MWM", "Cummins"];
const HULL_MATERIALS = ["Alumínio", "Madeira", "Fibra"];
const LOCATIONS = ["Manaus, AM"];

interface FiltersComponentProps {
  filters: ListingFilters;
  onFiltersChange: (filters: ListingFilters) => void;
}

export function Filters({ filters, onFiltersChange }: FiltersComponentProps) {
  const [horsepower, setHorsepower] = useState(
    filters.horsepower || { min: 0, max: 500 },
  );
  const [passengerCapacity, setPassengerCapacity] = useState(
    filters.passengerCapacity || { min: 0, max: 300 },
  );
  const [length, setLength] = useState(filters.length || { min: 0, max: 30 });
  const [priceRange, setPriceRange] = useState(
    filters.priceRange || { min: 0, max: 500000 },
  );

  const handleMotorTypeChange = (motorType: string, checked: boolean) => {
    const motorTypes = filters.motorTypes || [];
    const updated = checked
      ? [...motorTypes, motorType]
      : motorTypes.filter((m) => m !== motorType);
    onFiltersChange({
      ...filters,
      motorTypes: updated.length > 0 ? updated : undefined,
    });
  };

  const handleHullMaterialChange = (material: string, checked: boolean) => {
    const materials = filters.hullMaterials || [];
    const updated = checked
      ? [...materials, material]
      : materials.filter((m) => m !== material);
    onFiltersChange({
      ...filters,
      hullMaterials: updated.length > 0 ? updated : undefined,
    });
  };

  const handleHorsepowerChange = (value: number[]) => {
    const newRange = { min: value[0], max: value[1] };
    setHorsepower(newRange);
    onFiltersChange({ ...filters, horsepower: newRange });
  };

  const handlePassengerCapacityChange = (value: number[]) => {
    const newRange = { min: value[0], max: value[1] };
    setPassengerCapacity(newRange);
    onFiltersChange({ ...filters, passengerCapacity: newRange });
  };

  const handleLengthChange = (value: number[]) => {
    const newRange = { min: value[0], max: value[1] };
    setLength(newRange);
    onFiltersChange({ ...filters, length: newRange });
  };

  const handlePriceChange = (value: number[]) => {
    const newRange = { min: value[0], max: value[1] };
    setPriceRange(newRange);
    onFiltersChange({ ...filters, priceRange: newRange });
  };

  const handleClearFilters = () => {
    setHorsepower({ min: 0, max: 500 });
    setPassengerCapacity({ min: 0, max: 300 });
    setLength({ min: 0, max: 30 });
    setPriceRange({ min: 0, max: 500000 });
    onFiltersChange({});
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 h-fit sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-gray-900">Filtros</h2>
        <button
          onClick={handleClearFilters}
          className="text-xs text-blue-600 hover:text-blue-900 font-medium"
        >
          Limpar tudo
        </button>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {/* Preço */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-semibold">
            Preço
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="space-y-2">
              <Slider
                min={0}
                max={500000}
                step={10000}
                value={[priceRange.min, priceRange.max]}
                onValueChange={handlePriceChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>
                  R${" "}
                  {priceRange.min.toLocaleString("pt-BR", {
                    minimumFractionDigits: 0,
                  })}
                </span>
                <span>
                  R${" "}
                  {priceRange.max.toLocaleString("pt-BR", {
                    minimumFractionDigits: 0,
                  })}
                </span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Tipo de Motor */}
        <AccordionItem value="motor">
          <AccordionTrigger className="text-sm font-semibold">
            Tipo de Motor
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            {MOTOR_TYPES.map((motorType) => (
              <div key={motorType} className="flex items-center space-x-2">
                <Checkbox
                  id={motorType}
                  checked={filters.motorTypes?.includes(motorType) || false}
                  onCheckedChange={(checked) =>
                    handleMotorTypeChange(motorType, checked === true)
                  }
                />
                <Label htmlFor={motorType} className="text-sm cursor-pointer">
                  {motorType}
                </Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Potência (HP) */}
        <AccordionItem value="horsepower">
          <AccordionTrigger className="text-sm font-semibold">
            Potência (HP)
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="space-y-2">
              <Slider
                min={0}
                max={500}
                step={10}
                value={[horsepower.min, horsepower.max]}
                onValueChange={handleHorsepowerChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>{horsepower.min} HP</span>
                <span>{horsepower.max} HP</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Capacidade de Passageiros */}
        <AccordionItem value="passengers">
          <AccordionTrigger className="text-sm font-semibold">
            Capacidade (Passageiros)
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="space-y-2">
              <Slider
                min={0}
                max={300}
                step={10}
                value={[passengerCapacity.min, passengerCapacity.max]}
                onValueChange={handlePassengerCapacityChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>{passengerCapacity.min}</span>
                <span>{passengerCapacity.max}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Comprimento (Metros) */}
        <AccordionItem value="length">
          <AccordionTrigger className="text-sm font-semibold">
            Comprimento (Metros)
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="space-y-2">
              <Slider
                min={0}
                max={30}
                step={0.5}
                value={[length.min, length.max]}
                onValueChange={handleLengthChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-600">
                <span>{length.min.toFixed(1)}m</span>
                <span>{length.max.toFixed(1)}m</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Material do Casco */}
        <AccordionItem value="hull">
          <AccordionTrigger className="text-sm font-semibold">
            Material do Casco
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            {HULL_MATERIALS.map((material) => (
              <div key={material} className="flex items-center space-x-2">
                <Checkbox
                  id={material}
                  checked={filters.hullMaterials?.includes(material) || false}
                  onCheckedChange={(checked) =>
                    handleHullMaterialChange(material, checked === true)
                  }
                />
                <Label htmlFor={material} className="text-sm cursor-pointer">
                  {material}
                </Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Localização */}
        <AccordionItem value="location">
          <AccordionTrigger className="text-sm font-semibold">
            Localização
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            {LOCATIONS.map((location) => (
              <div key={location} className="flex items-center space-x-2">
                <Checkbox
                  id={location}
                  checked={filters.location === location}
                  onCheckedChange={(checked) =>
                    onFiltersChange({
                      ...filters,
                      location: checked ? location : undefined,
                    })
                  }
                />
                <Label htmlFor={location} className="text-sm cursor-pointer">
                  {location}
                </Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
