import { ChefHat, UtensilsCrossed, Apple, Soup, GlassWater } from "lucide-react";
import productBakery from "@/assets/product-bakery.jpg";
import productRestaurant from "@/assets/product-restaurant.jpg";
import productFruit from "@/assets/product-fruit.jpg";
import productKitchen from "@/assets/product-kitchen.jpg";
import productJuice from "@/assets/product-juice.jpg";

import equipDeckOven from "@/assets/equip-deck-oven.jpg";
import equipRackOven from "@/assets/equip-rack-oven.jpg";
import equipSpiralMixer from "@/assets/equip-spiral-mixer.jpg";
import equipDoughDivider from "@/assets/equip-dough-divider.jpg";
import equipProofer from "@/assets/equip-proofer.jpg";
import equipBreadSlicer from "@/assets/equip-bread-slicer.jpg";

import equipDeepFryer from "@/assets/equip-deep-fryer.jpg";
import equipCharGrill from "@/assets/equip-char-grill.jpg";
import equipDisplayCounter from "@/assets/equip-display-counter.jpg";
import equipRefrigerator from "@/assets/equip-refrigerator.jpg";
import equipFoodWarmer from "@/assets/equip-food-warmer.jpg";
import equipIceMachine from "@/assets/equip-ice-machine.jpg";

import equipWashingLine from "@/assets/equip-washing-line.jpg";
import equipSortingMachine from "@/assets/equip-sorting-machine.jpg";
import equipCuttingMachine from "@/assets/equip-cutting-machine.jpg";
import equipDryer from "@/assets/equip-dryer.jpg";
import equipPackagingLine from "@/assets/equip-packaging-line.jpg";
import equipColdStorage from "@/assets/equip-cold-storage.jpg";

import equipCookingRange from "@/assets/equip-cooking-range.jpg";
import equipSteamTable from "@/assets/equip-steam-table.jpg";
import equipVentilationHood from "@/assets/equip-ventilation-hood.jpg";
import equipPrepTable from "@/assets/equip-prep-table.jpg";
import equipDishwasher from "@/assets/equip-dishwasher.jpg";
import equipStorageUnit from "@/assets/equip-storage-unit.jpg";

import equipJuiceExtractor from "@/assets/equip-juice-extractor.jpg";
import equipPasteurizer from "@/assets/equip-pasteurizer.jpg";
import equipFillingMachine from "@/assets/equip-filling-machine.jpg";
import equipBottleWasher from "@/assets/equip-bottle-washer.jpg";
import equipLabelingMachine from "@/assets/equip-labeling-machine.jpg";
import equipConveyor from "@/assets/equip-conveyor.jpg";

export interface EquipmentDetail {
  name: string;
  image: string;
  desc: string;
  video?: string;
  gallery?: string[];
}

export interface ProductCategory {
  icon: typeof ChefHat;
  num: string;
  title: string;
  desc: string;
  image: string;
  fullDesc: string;
  equipment: EquipmentDetail[];
}

export const items: ProductCategory[] = [
  {
    icon: ChefHat,
    num: "01",
    title: "BAKING EQUIPMENT",
    desc: "Deck ovens, rack ovens, mixers, proofers and complete bakery lines — powering Africa's bakeries from Nairobi to Dar es Salaam.",
    image: productBakery,
    fullDesc: "Our baking equipment range covers everything from small mtaa bakeries to large-scale industrial bread production across East Africa. We supply deck ovens for crusty breads, rack ovens for high-volume baking, spiral mixers for consistent dough, dough dividers for uniform portioning, proofers for optimal fermentation, and bread slicers for retail-ready packaging. All equipment comes with full installation and after-sales support by our Kenyan engineering team.",
    equipment: [
      { name: "Deck Ovens", image: equipDeckOven, desc: "Multi-deck stone hearth ovens with independent temperature control per deck. Ideal for artisan breads, pastries, and pizza with authentic crusty finish." },
      { name: "Rack Ovens", image: equipRackOven, desc: "High-capacity rotary rack ovens for uniform baking of up to 200 loaves per cycle. Hot air circulation ensures even browning across all trays." },
      { name: "Spiral Mixers", image: equipSpiralMixer, desc: "Heavy-duty spiral dough mixers from 20kg to 200kg capacity. Consistent dough development with variable speed and automatic timer controls." },
      { name: "Dough Dividers", image: equipDoughDivider, desc: "Precision hydraulic dough dividers for uniform portioning. Adjustable weight settings from 100g to 1kg per piece for consistent product sizing." },
      { name: "Proofers", image: equipProofer, desc: "Temperature and humidity-controlled proofing cabinets for optimal yeast fermentation. Holds standard baking trays with programmable proof cycles." },
      { name: "Bread Slicers", image: equipBreadSlicer, desc: "Automatic bread slicing machines with adjustable thickness from 8mm to 25mm. Handles up to 400 loaves per hour for retail-ready packaging." },
    ],
  },
  {
    icon: UtensilsCrossed,
    num: "02",
    title: "FAST FOODS & RESTAURANTS",
    desc: "Fryers, grills, refrigeration, display counters — everything for your nyama choma joint, café, or restaurant chain.",
    image: productRestaurant,
    fullDesc: "We equip fast food outlets, restaurants, and vibrant African eateries with commercial-grade cooking equipment. Our range includes deep fryers for crispy chips and chicken, char grills for flame-grilled nyama choma, heated display counters for showcasing your dishes, commercial refrigerators, food warmers for buffet service, and ice machines. From a single kiosk to a restaurant chain, we handle complete kitchen fit-outs.",
    equipment: [
      { name: "Deep Fryers", image: equipDeepFryer, desc: "Gas and electric deep fryers with 10L to 40L oil capacity. Built-in thermostats maintain precise oil temperature for crispy chips, chicken, and mandazi." },
      { name: "Char Grills", image: equipCharGrill, desc: "Heavy-duty lava rock and gas char grills for authentic flame-grilled nyama choma, burgers, and steaks. Multiple burner zones for heat control." },
      { name: "Display Counters", image: equipDisplayCounter, desc: "Heated and refrigerated glass display counters to showcase your dishes. LED lighting and curved glass design attract customers and keep food fresh." },
      { name: "Refrigerators", image: equipRefrigerator, desc: "Commercial upright and under-counter refrigerators and freezers. Stainless steel construction with digital temperature control and energy-efficient compressors." },
      { name: "Food Warmers", image: equipFoodWarmer, desc: "Bain marie and heated display food warmers for buffet service. Wet and dry heat options to keep food at safe serving temperatures for extended periods." },
      { name: "Ice Machines", image: equipIceMachine, desc: "Commercial ice makers producing 25kg to 500kg of ice daily. Cube, nugget, and flake ice options for beverages, food display, and preservation." },
    ],
  },
  {
    icon: Apple,
    num: "03",
    title: "FRUIT & VEGETABLE PROCESSING",
    desc: "Washing, sorting, cutting, drying and packaging — turning Africa's abundant harvest into value-added products.",
    image: productFruit,
    fullDesc: "Our processing lines transform Africa's abundant produce — mangoes from Meru, oranges from Machakos, passion fruits from the highlands — into market-ready products. We provide bubble washing machines, optical sorting systems, precision cutting equipment, hot air dryers for preservation, packaging lines, and cold storage solutions to maintain freshness from farm to shelf.",
    equipment: [
      { name: "Washing Lines", image: equipWashingLine, desc: "Bubble washing machines with high-pressure spray jets for thorough cleaning of fruits and vegetables. Removes dirt, pesticides, and debris gently." },
      { name: "Sorting Machines", image: equipSortingMachine, desc: "Optical and mechanical sorting systems that grade produce by size, colour, and quality. Ensures consistent product standards for export and local markets." },
      { name: "Cutting Equipment", image: equipCuttingMachine, desc: "Multi-function vegetable cutters and fruit dicers for uniform slicing, dicing, and shredding. Stainless steel blades handle high volumes efficiently." },
      { name: "Dryers", image: equipDryer, desc: "Hot air circulation dryers for dehydrating fruits, vegetables, and herbs. Adjustable temperature and airflow for preserving nutrients and natural flavour." },
      { name: "Packaging Lines", image: equipPackagingLine, desc: "Automatic weighing, filling, and sealing machines for pouches, bags, and containers. Nitrogen flush options for extended shelf life of dried products." },
      { name: "Cold Storage", image: equipColdStorage, desc: "Walk-in cold rooms and blast freezers for preserving freshness from farm to shelf. Custom sizes with energy-efficient refrigeration panels." },
    ],
  },
  {
    icon: Soup,
    num: "04",
    title: "COMMERCIAL KITCHEN",
    desc: "Complete kitchen setups for hotels, hospitals, schools and catering institutions across Africa.",
    image: productKitchen,
    fullDesc: "We design and install complete commercial kitchens for Africa's growing hospitality industry — hotels along the Kenyan coast, hospitals in upcountry towns, university dining halls, and large-scale catering operations. Our solutions include gas and electric cooking ranges, steam tables, stainless steel ventilation hoods, prep stations, industrial dishwashers, and modular storage. Every kitchen is custom-designed for African conditions.",
    equipment: [
      { name: "Cooking Ranges", image: equipCookingRange, desc: "4 to 8 burner gas and electric cooking ranges with oven compartments. Heavy-duty cast iron grates and stainless steel body built for African commercial kitchens." },
      { name: "Steam Tables", image: equipSteamTable, desc: "Wet and dry steam tables for buffet and canteen service. Multiple gastronorm pan slots keep large quantities of food at perfect serving temperature." },
      { name: "Ventilation Hoods", image: equipVentilationHood, desc: "Stainless steel exhaust hoods with grease filters and extraction fans. Custom fabricated to fit any kitchen layout with fire suppression compatibility." },
      { name: "Prep Tables", image: equipPrepTable, desc: "Stainless steel work tables with backsplash and undershelf storage. Available with built-in sinks, cutting boards, and refrigerated bases for prep efficiency." },
      { name: "Dishwashers", image: equipDishwasher, desc: "Pass-through and conveyor dishwashers for high-volume washing. Hot water sanitisation cycles clean up to 1,000 plates per hour with minimal water usage." },
      { name: "Storage Units", image: equipStorageUnit, desc: "Heavy-duty stainless steel shelving and storage racks. Food-safe construction with adjustable shelf heights and mobile options for flexible kitchen layouts." },
    ],
  },
  {
    icon: GlassWater,
    num: "05",
    title: "JUICE PROCESSING",
    desc: "Extraction, pasteurization, filling — complete juice production lines for Africa's tropical fruit bounty.",
    image: productJuice,
    fullDesc: "Our juice processing lines handle everything from fruit reception to bottled product — perfect for Africa's incredible variety of tropical fruits. We supply citrus and multi-fruit extractors, pasteurizers for safe shelf-stable juice, filling machines for bottles and pouches, automatic bottle washers, labeling machines, and conveyor systems for continuous production. Ideal for processing Kenya's passion fruits, mangoes, and oranges.",
    equipment: [
      { name: "Juice Extractors", image: equipJuiceExtractor, desc: "Citrus and multi-fruit extractors processing up to 2 tonnes per hour. Separates juice from pulp, seeds, and peel with maximum yield extraction." },
      { name: "Pasteurizers", image: equipPasteurizer, desc: "Plate and tubular pasteurizers for safe, shelf-stable juice. HTST and UHT options preserve natural flavour while eliminating harmful bacteria." },
      { name: "Filling Machines", image: equipFillingMachine, desc: "Automatic liquid filling machines for bottles, cartons, and pouches. Volumetric and gravity filling with speeds up to 3,000 units per hour." },
      { name: "Bottle Washers", image: equipBottleWasher, desc: "Rotary and linear bottle washing machines for new and returnable bottles. Hot water and chemical rinse cycles ensure hygiene before filling." },
      { name: "Labeling Machines", image: equipLabelingMachine, desc: "Automatic wrap-around and front-back labeling machines. Handle various bottle shapes and sizes with precise label placement and speed." },
      { name: "Conveyors", image: equipConveyor, desc: "Stainless steel belt and roller conveyors connecting all production stages. Variable speed drives for smooth product flow from extraction to packaging." },
    ],
  },
];
