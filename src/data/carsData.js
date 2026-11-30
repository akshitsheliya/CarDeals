// Rich realistic mock dataset for popular Indian new cars
export const CARS_DATA = [
  {
    id: "tata-nexon",
    name: "Tata Nexon",
    brand: "Tata",
    bodyType: "Compact SUV",
    tagline: "India's 5-Star Safety Icon with Futuristic Digital Cockpit",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141867/nexon-exterior-right-front-three-quarter-79.png?isig=0&q=80",
    exShowroomPrice: {
      min: 799000,
      max: 1549000,
      display: "₹7.99 - 15.49 Lakh"
    },
    safetyRating: "★ 5-Star Bharat NCAP",
    safetyScore: 98,
    fuelTypes: ["Petrol", "Diesel", "CNG"],
    transmissions: ["Manual", "Automatic (DCA)", "AMT"],
    mileage: "17.44 kmpl (Petrol) / 23.23 kmpl (Diesel)",
    waitingPeriod: "3-5 Weeks in Delhi",
    currentDiscount: "₹45,000 Festive Cash + Exchange Bonus",
    discountAmount: 45000,
    seatingCapacity: "5 Seater",
    groundClearance: "208 mm",
    bootSpace: "382 Litres",
    colors: [
      { name: "Pristine White", hex: "#F3F4F6", border: "#E5E7EB" },
      { name: "Daytona Grey", hex: "#4B5563", border: "#374151" },
      { name: "Flame Red", hex: "#DC2626", border: "#B91C1C" },
      { name: "Calgary White Dual-Tone", hex: "#1F2937", border: "#111827" },
      { name: "Fearless Purple", hex: "#4C1D95", border: "#3B0764" }
    ],
    aiVerdict: {
      summary: "The benchmark for safety and high-speed highway stability in the sub-4m compact SUV class.",
      pros: [
        "Uncompromised 5-Star Bharat NCAP crash safety score with standard 6 airbags & ESP.",
        "Generous 208mm ground clearance glides over the worst Indian potholes and monsoon puddles.",
        "Segment-first 10.25-inch dual screens with crisp 360-degree blind-view camera system.",
        "Punchy 260 Nm diesel engine option remains unrivaled for long-distance cruising."
      ],
      cons: [
        "3-cylinder turbo petrol engine exhibits slight vibrations at idle compared to Korean 4-cylinders.",
        "Entry-level AMT gearbox is jerky; DCA dual-clutch transmission is recommended but pricier.",
        "Touch-based climate controls require taking your eyes off the road while driving."
      ],
      bestFor: "Safety-conscious families who frequently travel between cities and demand high-speed highway composure."
    },
    variants: [
      {
        id: "smart-plus",
        name: "Smart+ 1.2 Petrol MT",
        price: 889000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["6 Airbags Standard", "ESP & Hill Hold", "LED DRLs", "All Power Windows", "7-inch Touchscreen"],
        isVFM: false,
        aiDecoderNote: "Decent entry point for tight budgets, but skips wireless Apple CarPlay and rear parking sensors camera. Better to stretch to Pure S."
      },
      {
        id: "pure-s",
        name: "Pure S 1.2 Petrol MT",
        price: 1029000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["Electric Sunroof", "Touchscreen with Android Auto", "Rear AC Vents", "Voice-assisted controls", "LED Projector Headlamps"],
        isVFM: true,
        aiDecoderNote: "⭐ AUTOPURE Sweet Spot: Hits the sub-₹10.5L mark while packing the electric sunroof, touchscreen, rear AC vents, and essential family features. Maximum resale value."
      },
      {
        id: "creative-plus-dca",
        name: "Creative+ 1.2 Petrol DCA",
        price: 1299000,
        fuel: "Petrol",
        transmission: "Automatic",
        keyFeatures: ["7-Speed Dual Clutch Automatic", "10.25-inch Floating Screen", "360-Degree Camera", "Sequential LED Turn Signals", "Wireless Charger"],
        isVFM: true,
        aiDecoderNote: "⭐ Best City Automatic: The 7-speed wet-clutch DCA completely eliminates AMT jerkiness and adds the razor-sharp 360-degree camera system."
      },
      {
        id: "fearless-plus-s-diesel",
        name: "Fearless+ S 1.5 Diesel MT",
        price: 1499000,
        fuel: "Diesel",
        transmission: "Manual",
        keyFeatures: ["260 Nm Torque Diesel", "JBL 8-Speaker Audio with Subwoofer", "Ventilated Front Seats", "Air Purifier with AQI Display", "Leatherette Upholstery"],
        isVFM: false,
        aiDecoderNote: "Premium tourer for heavy mile-munchers (>2,000 km/month). Ventilated seats are sublime in Indian summers, but price approaches midsize SUVs."
      }
    ],
    fiveYearCost: {
      fuelCost: 385000,
      serviceCost: 48000,
      insuranceCost: 95000,
      totalFiveYearRunning: 528000,
      annualEstimate: 105600,
      fuelCostPerKm: 5.8
    },
    specs: {
      "engine": {
            "displacement": "1199 cc",
            "engineType": "1.2L Turbocharged Revotron",
            "power": "118 bhp @ 5500 rpm",
            "torque": "170 Nm @ 1750-4000 rpm",
            "cylinders": 3,
            "valves": 12,
            "turbocharger": "Yes",
            "transmission": "7-Speed DCA Dual Clutch / 6MT",
            "drivetrain": "FWD",
            "emissionStandard": "BS6 Phase 2 (RDE Compliant)"
      },
      "dimensions": {
            "length": "3995 mm",
            "width": "1804 mm",
            "height": "1620 mm",
            "wheelbase": "2498 mm",
            "groundClearance": "208 mm",
            "kerbWeight": "1260 kg",
            "bootSpace": "382 Litres",
            "seatingCapacity": "5 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "44 Litres",
            "claimedMileage": "17.44 kmpl",
            "realWorldRange": "640 km"
      },
      "suspensionBrakes": {
            "frontSuspension": "Independent, Lower Wishbone, McPherson Strut with Coil Spring",
            "rearSuspension": "Semi-Independent, Open Profile Twist Beam with Stabiliser Bar",
            "frontBrakes": "Disc",
            "rearBrakes": "Drum",
            "steeringType": "Electric Power Steering (Tilt & Telescopic)",
            "turningRadius": "5.1 Metres",
            "tyres": "215/60 R16 Alloy",
            "spareWheel": "Steel (215/60 R16)"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 5-Star Bharat NCAP (32.22/34 Adult)",
            "airbags": "6 Airbags Standard Across All Variants",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": true,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": true,
            "adas": false
      },
      "exterior": {
            "sunroof": "Voice-Assisted Electric Sunroof",
            "headlamps": "Bi-Function Full LED Projector",
            "drls": "Sequential LED DRLs with Welcome Animation",
            "tailLamps": "Connected X-Factor LED Tail Lamps",
            "fogLamps": "Front LED with Cornering Assist",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "16-inch Diamond Cut Aero Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Benecke-Kaliko Dual-Tone Leatherette",
            "ventilatedSeats": true,
            "driverSeatAdjust": "6-Way Height Adjustable with Lumbar Support",
            "climateControl": "Fully Automatic Temperature Control with Capacitive Touch",
            "rearAcVents": true,
            "cruiseControl": true,
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": "Air-O-Care with Real-time AQI Display",
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "10.25-inch Floating HD Touchscreen by HARMAN",
            "digitalCluster": "10.25-inch Configurable Full Digital Instrument Cluster",
            "speakers": "JBL 8-Speaker Sound Suite + Subwoofer",
            "wirelessCarPlay": true,
            "connectedTech": "iRA 2.0 (Over 50 Connected Car Features)",
            "usbPorts": "Type-A & 45W Fast Type-C Ports (Front & Rear)"
      }
},
    userRatings: {
      "overall": 4.6,
      "totalReviews": "1,420 Verified Owners",
      "breakdown": {
            "exterior": 4.8,
            "performance": 4.5,
            "comfort": 4.6,
            "vfm": 4.7,
            "mileage": 4.3
      },
      "topReview": {
            "author": "Vikramaditya S.",
            "verified": true,
            "headline": "Undisputed Safety & High-Speed Highway Composure",
            "text": "Completed 18,000 km across North India. The 5-star build quality and high ground clearance instill tremendous confidence on rough monsoons. The DCA gearbox is buttery smooth in city traffic.",
            "ownershipMonths": 8
      }
}
  },
  {
    id: "mahindra-xuv700",
    name: "Mahindra XUV700",
    brand: "Mahindra",
    bodyType: "SUV",
    tagline: "Unrivalled 200 PS Power with Level-2 ADAS & Dual HD Screens",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/205104/xuv-7xo-exterior-right-front-three-quarter-547.png?isig=0&q=80",
    exShowroomPrice: {
      min: 1399000,
      max: 2699000,
      display: "₹13.99 - 26.99 Lakh"
    },
    safetyRating: "★ 5-Star Global NCAP",
    safetyScore: 99,
    fuelTypes: ["Petrol", "Diesel"],
    transmissions: ["Manual", "Automatic"],
    mileage: "13.0 kmpl (Petrol) / 16.5 kmpl (Diesel)",
    waitingPeriod: "6-8 Weeks in Delhi",
    currentDiscount: "₹70,000 Corporate & Dealer Exchange Benefit",
    discountAmount: 70000,
    seatingCapacity: "5 or 7 Seater",
    groundClearance: "200 mm",
    bootSpace: "450 Litres (3rd row folded)",
    colors: [
      { name: "Everest White", hex: "#FAFAFA", border: "#E4E4E7" },
      { name: "Midnight Black", hex: "#111827", border: "#000000" },
      { name: "Electric Blue", hex: "#1D4ED8", border: "#1E40AF" },
      { name: "Dazzling Silver", hex: "#9CA3AF", border: "#6B7280" },
      { name: "Red Rage", hex: "#991B1B", border: "#7F1D1D" }
    ],
    aiVerdict: {
      summary: "The undisputed king of power, high-speed road manners, and highway dominance under ₹30 Lakh.",
      pros: [
        "Monstrous 200 PS mStallion Turbo Petrol engine is the most powerful under ₹40 Lakh.",
        "Flawless Level-2 ADAS suite (Adaptive Cruise, Lane Keep Assist, Auto Emergency Braking).",
        "Monumental panoramic skyroof is the largest in its segment with impressive tinting.",
        "Supple high-speed suspension tuning eliminates body roll on Indian expressways."
      ],
      cons: [
        "Heavy city fuel consumption: Petrol version returns 8-9 kmpl in bumper-to-bumper traffic.",
        "Third-row seat room is tight for tall adults over 5'9\" on long journeys.",
        "Infotainment software can occasionally freeze or lag on wireless CarPlay boot."
      ],
      bestFor: "Highway tourers, large joint families, and power enthusiasts who love open expressway sprints."
    },
    variants: [
      {
        id: "mx-petrol",
        name: "MX 2.0 Turbo Petrol (5-Seater)",
        price: 1399000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["200 PS mStallion Engine", "8-inch Touchscreen", "7-inch Instrument Cluster", "ESC & Dual Airbags", "Smart Door Handles"],
        isVFM: true,
        aiDecoderNote: "Insane Power Value: 200 horsepower SUV for under ₹14 Lakh! Ideal base for custom audio and leather interior upgrades."
      },
      {
        id: "ax5-select-petrol",
        name: "AX5 Select 2.0 Petrol MT (7-Seater)",
        price: 1689000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["Panoramic Skyroof", "Dual 10.25-inch Connected Screens", "Wireless Android Auto / Apple CarPlay", "Push Button Start", "LED DRLs"],
        isVFM: true,
        aiDecoderNote: "⭐ High-Demand Sweet Spot: Gives you the monumental dual Mercedes-style screens and the panoramic sunroof at an unbeatable ₹16.89L."
      },
      {
        id: "ax7-diesel-at",
        name: "AX7 2.2 Diesel AT (7-Seater)",
        price: 2199000,
        fuel: "Diesel",
        transmission: "Automatic",
        keyFeatures: ["Level-2 ADAS Suite", "6-Way Power Driver Seat with Memory", "Leatherette Seats", "18-inch Diamond Cut Alloys", "Dual Zone Climate Control"],
        isVFM: false,
        aiDecoderNote: "Flagship Luxury: ADAS lane keep and adaptive cruise control make expressway driving completely fatigue-free. Great diesel fuel economy."
      },
      {
        id: "ax7l-awd-diesel",
        name: "AX7 Luxury AWD 2.2 Diesel AT",
        price: 2699000,
        fuel: "Diesel",
        transmission: "Automatic",
        keyFeatures: ["All-Wheel Drive (AWD)", "Sony 3D 12-Speaker Sound", "Blind View Monitor", "360-degree Surround View", "Stop & Go Adaptive Cruise"],
        isVFM: false,
        aiDecoderNote: "Ultimate all-weather touring weapon for Ladakh, Spiti, and monsoons. On-demand AWD traction with Sony immersive audio."
      }
    ],
    fiveYearCost: {
      fuelCost: 620000,
      serviceCost: 65000,
      insuranceCost: 145000,
      totalFiveYearRunning: 830000,
      annualEstimate: 166000,
      fuelCostPerKm: 7.9
    },
    specs: {
      "engine": {
            "displacement": "1997 cc",
            "engineType": "2.0L mStallion Turbocharged Petrol",
            "power": "197 bhp @ 5000 rpm",
            "torque": "380 Nm @ 1750-3000 rpm",
            "cylinders": 4,
            "valves": 16,
            "turbocharger": "Yes",
            "transmission": "6-Speed Aisin Torque Converter Automatic / 6MT",
            "drivetrain": "FWD / Optional AWD (Diesel)",
            "emissionStandard": "BS6 Phase 2 (RDE Compliant)"
      },
      "dimensions": {
            "length": "4695 mm",
            "width": "1890 mm",
            "height": "1755 mm",
            "wheelbase": "2750 mm",
            "groundClearance": "200 mm",
            "kerbWeight": "1620 kg",
            "bootSpace": "450 Litres (3rd row folded)",
            "seatingCapacity": "5 or 7 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "60 Litres",
            "claimedMileage": "13.0 kmpl (Petrol) / 16.5 kmpl (Diesel)",
            "realWorldRange": "720 km"
      },
      "suspensionBrakes": {
            "frontSuspension": "McPherson Strut with FSD (Frequency Selective Damping) & Stabiliser Bar",
            "rearSuspension": "Multi-Link Independent Suspension with FSD & Stabiliser Bar",
            "frontBrakes": "Ventilated Disc",
            "rearBrakes": "Solid Disc",
            "steeringType": "Electric Power Steering with Drive Modes (Zip, Zap, Zoom)",
            "turningRadius": "5.4 Metres",
            "tyres": "235/60 R18 Diamond Cut Alloy",
            "spareWheel": "Space Saver Steel (155/90 R17)"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 5-Star Global NCAP (Safer Choice Award)",
            "airbags": "7 Airbags (including Driver Knee Airbag)",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": true,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": true,
            "adas": true
      },
      "exterior": {
            "sunroof": "Panoramic Skyroof (Largest in Segment, 1360mm x 870mm)",
            "headlamps": "Clear-view Full LED with Auto Booster Headlamps",
            "drls": "Arrowhead LED Daytime Running Lights",
            "tailLamps": "Arrow-tip Sculpted LED Tail Lamps",
            "fogLamps": "Cornering LED Fog Lamps",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "18-inch Diamond Cut Dual Tone Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Plush White Perforated Leatherette",
            "ventilatedSeats": true,
            "driverSeatAdjust": "6-Way Power Driver Seat with Memory & Welcome Retract",
            "climateControl": "Dual-Zone Automatic Climate Control with Air Ionizer",
            "rearAcVents": true,
            "cruiseControl": "Adaptive Cruise Control with Stop-and-Go (ADAS)",
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": "Smart Clean Air Filter with N95 Grade Media",
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "10.25-inch Dual Super-Screen Curved Display HD",
            "digitalCluster": "10.25-inch Full Digital Virtual Instrument Cockpit",
            "speakers": "Sony 3D 12-Speaker Immersive Audio with Roof Speakers",
            "wirelessCarPlay": true,
            "connectedTech": "AdrenoX with Alexa Built-in & 75+ Telematics Features",
            "usbPorts": "Dual USB-C Fast Ports in 1st & 2nd Rows"
      }
},
    userRatings: {
      "overall": 4.7,
      "totalReviews": "2,180 Verified Owners",
      "breakdown": {
            "exterior": 4.9,
            "performance": 4.9,
            "comfort": 4.7,
            "vfm": 4.6,
            "mileage": 4
      },
      "topReview": {
            "author": "Col. Rajeshwardas K.",
            "verified": true,
            "headline": "Unrivalled 200PS Power & Level-2 ADAS Magic",
            "text": "The adaptive cruise control on the Samruddhi Mahamarg makes 600km long drives effortless. The Sony sound system with roof speakers creates an IMAX-like theater inside.",
            "ownershipMonths": 14
      }
}
  },
  {
    id: "hyundai-creta",
    name: "Hyundai Creta",
    brand: "Hyundai",
    bodyType: "SUV",
    tagline: "India's Default Favorite with Plush Luxury & 70+ Connected Features",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-6.png?isig=0&q=80",
    exShowroomPrice: {
      min: 1099000,
      max: 2015000,
      display: "₹10.99 - 20.15 Lakh"
    },
    safetyRating: "★ 3-Star Global NCAP (2024 Gen Under Testing)",
    safetyScore: 88,
    fuelTypes: ["Petrol", "Diesel"],
    transmissions: ["Manual", "Automatic"],
    mileage: "17.4 kmpl (Petrol) / 21.8 kmpl (Diesel)",
    waitingPeriod: "8-12 Weeks in Delhi",
    currentDiscount: "No Cash Discount (Free 3-Year Maintenance Shield)",
    discountAmount: 0,
    seatingCapacity: "5 Seater",
    groundClearance: "190 mm",
    bootSpace: "433 Litres",
    colors: [
      { name: "Atlas White", hex: "#FFFFFF", border: "#E5E7EB" },
      { name: "Abyss Black", hex: "#0A0A0A", border: "#262626" },
      { name: "Titan Grey Matte", hex: "#52525B", border: "#3F3F46" },
      { name: "Ranger Khaki", hex: "#71717A", border: "#52525B" },
      { name: "Fiery Red", hex: "#B91C1C", border: "#991B1B" }
    ],
    aiVerdict: {
      summary: "The most effortless car to live with in India. Supreme resale value and silky-smooth city automatics.",
      pros: [
        "Unrivaled ease of driving: ultra-light steering and silky iVT automatic in dense traffic.",
        "Best-in-class cabin fit and finish with ventilated seats and Bose 8-speaker audio.",
        "Highest resale value index in the Indian second-hand market after 3-5 years.",
        "Comprehensive nationwide service touchpoints with zero parts turnaround delay."
      ],
      cons: [
        "Waiting periods are long (up to 12 weeks) and dealers rarely offer cash discounts.",
        "Previous generation scored 3-Stars in crash tests (current facelift body shell reinforced).",
        "Turbo Petrol variant is quite expensive at over ₹24 Lakhs on-road."
      ],
      bestFor: "Urban commuters seeking a reliable, low-effort daily runabout with premium creature comforts."
    },
    variants: [
      {
        id: "creta-e",
        name: "E 1.5 Petrol MT",
        price: 1099000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["6 Airbags Standard", "All-wheel Disc Brakes", "TPMS (Highline)", "Projector Headlamps", "Rear AC Vents"],
        isVFM: false,
        aiDecoderNote: "Barebones base trim. Misses music system, steering controls, and rear wiper. Only for heavy aftermarket customizers."
      },
      {
        id: "creta-s-optional-ivt",
        name: "S(O) 1.5 Petrol iVT Automatic",
        price: 1582000,
        fuel: "Petrol",
        transmission: "Automatic",
        keyFeatures: ["Panoramic Sunroof", "iVT Stepless Automatic", "Dual Zone Automatic AC", "17-inch Black Alloys", "Electronic Parking Brake"],
        isVFM: true,
        aiDecoderNote: "⭐ The Urban Commuter Gold Standard: The combination of panoramic sunroof and butter-smooth CVT automatic under ₹16 Lakh ex-showroom makes this our top recommendation."
      },
      {
        id: "creta-sx-tech-diesel",
        name: "SX Tech 1.5 Diesel MT",
        price: 1745000,
        fuel: "Diesel",
        transmission: "Manual",
        keyFeatures: ["Level-2 Hyundai SmartSense ADAS", "10.25-inch Nav Screen", "Bose 8-Speaker Audio", "Wireless Charging", "Blind Spot Collision Warning"],
        isVFM: true,
        aiDecoderNote: "Highway Mile-Muncher: Frugal 21.8 kmpl diesel engine paired with Level-2 ADAS safety tech for relaxed interstate touring."
      },
      {
        id: "creta-sx-optional-turbo-dct",
        name: "SX(O) 1.5 Turbo Petrol DCT",
        price: 2015000,
        fuel: "Petrol",
        transmission: "Automatic",
        keyFeatures: ["160 PS Turbo GDi Engine", "Ventilated Front Seats", "8-Way Power Driver Seat", "360-Degree Camera", "Paddle Shifters"],
        isVFM: false,
        aiDecoderNote: "For enthusiasts seeking hot-hatch acceleration (0-100 in 8.9s) wrapped in an executive luxury package."
      }
    ],
    fiveYearCost: {
      fuelCost: 410000,
      serviceCost: 42000,
      insuranceCost: 110000,
      totalFiveYearRunning: 562000,
      annualEstimate: 112400,
      fuelCostPerKm: 5.9
    },
    specs: {
      "engine": {
            "displacement": "1497 cc",
            "engineType": "1.5L Smartstream MPi Petrol / 1.5L CRDi Diesel",
            "power": "113 bhp @ 6300 rpm",
            "torque": "144 Nm @ 4500 rpm (Petrol) / 250 Nm (Diesel)",
            "cylinders": 4,
            "valves": 16,
            "turbocharger": "Optional 160PS Turbo GDi",
            "transmission": "Intelligent Variable Transmission (iVT) / 6MT",
            "drivetrain": "FWD",
            "emissionStandard": "BS6 Phase 2 (RDE Compliant)"
      },
      "dimensions": {
            "length": "4330 mm",
            "width": "1790 mm",
            "height": "1635 mm",
            "wheelbase": "2610 mm",
            "groundClearance": "190 mm",
            "kerbWeight": "1230 kg",
            "bootSpace": "433 Litres",
            "seatingCapacity": "5 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "50 Litres",
            "claimedMileage": "17.4 kmpl (Petrol) / 21.8 kmpl (Diesel)",
            "realWorldRange": "780 km"
      },
      "suspensionBrakes": {
            "frontSuspension": "McPherson Strut with Coil Spring",
            "rearSuspension": "Coupled Torsion Beam Axle with Gas Shock Absorbers",
            "frontBrakes": "Disc",
            "rearBrakes": "Disc (All-4 Discs Standard)",
            "steeringType": "Motor Driven Electric Power Steering",
            "turningRadius": "5.3 Metres",
            "tyres": "215/60 R17 Dual Tone Alloy",
            "spareWheel": "Steel (205/65 R16)"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 3-Star Global NCAP (Current Facelift Has Reinforced Structure)",
            "airbags": "6 Airbags Standard Across All Trims",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": true,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": true,
            "adas": true
      },
      "exterior": {
            "sunroof": "Voice Enabled Panoramic Sunroof",
            "headlamps": "Quad-Beam Full LED Headlamps with Horizon LED Strip",
            "drls": "Seamless Horizon LED DRL Position Lamps",
            "tailLamps": "Connected Horizon LED Tail Lamps",
            "fogLamps": "Integrated Bumper LED Fog Lamps",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "17-inch Diamond Cut Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Dual-Tone Cognac Brown & Pearl White Leatherette",
            "ventilatedSeats": true,
            "driverSeatAdjust": "8-Way Power Adjustable Driver Seat",
            "climateControl": "Dual Zone Automatic Temperature Control",
            "rearAcVents": true,
            "cruiseControl": "Smart Adaptive Cruise Control with Stop & Go",
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": "Auto Healthy Air Purifier with Touch Display",
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "10.25-inch Integrated HD Infotainment Screen",
            "digitalCluster": "10.25-inch High Resolution Digital Cluster with Themes",
            "speakers": "Bose Premium 8-Speaker Sound System",
            "wirelessCarPlay": true,
            "connectedTech": "Hyundai Bluelink with 70+ Connected Features & OTA",
            "usbPorts": "Front Type-A & Type-C + Rear Dual Type-C Chargers"
      }
},
    userRatings: {
      "overall": 4.6,
      "totalReviews": "3,450 Verified Owners",
      "breakdown": {
            "exterior": 4.7,
            "performance": 4.5,
            "comfort": 4.8,
            "vfm": 4.6,
            "mileage": 4.4
      },
      "topReview": {
            "author": "Sunil Narang",
            "verified": true,
            "headline": "The Gold Standard for Urban Luxury & Comfort",
            "text": "The iVT automatic is completely jerk-free in Mumbai bumper-to-bumper jams. The panoramic sunroof and ventilated seats keep the family delighted in peak summers.",
            "ownershipMonths": 6
      }
}
  },
  {
    id: "tata-punch-ev",
    name: "Tata Punch EV",
    brand: "Tata",
    bodyType: "EV",
    tagline: "India's First Dedicated acti.ev Platform SUV with 421 km Range",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/172825/punch-exterior-right-front-three-quarter-250.png?isig=0&q=80",
    exShowroomPrice: {
      min: 999000,
      max: 1429000,
      display: "₹9.99 - 14.29 Lakh"
    },
    safetyRating: "★ 5-Star Bharat NCAP (Highest Ever 31.46/32)",
    safetyScore: 99,
    fuelTypes: ["EV"],
    transmissions: ["Automatic"],
    mileage: "421 km Range (MIDC) / 290 km Real World",
    waitingPeriod: "Immediate Delivery in Delhi",
    currentDiscount: "₹65,000 Special Green Mobility Year-End Benefit",
    discountAmount: 65000,
    seatingCapacity: "5 Seater",
    groundClearance: "190 mm",
    bootSpace: "366 Litres + Frunk 14L",
    colors: [
      { name: "Pristine White Dual-Tone", hex: "#F3F4F6", border: "#E5E7EB" },
      { name: "Seaweed Green", hex: "#2D4A3E", border: "#1F342B" },
      { name: "Empowered Oxide", hex: "#A8A29E", border: "#78716C" },
      { name: "Daytona Grey", hex: "#4B5563", border: "#374151" }
    ],
    aiVerdict: {
      summary: "The highest crash-test score in Indian automotive history with ₹1.25 per km operating cost.",
      pros: [
        "Highest crash-test score ever awarded by Bharat NCAP (31.46/32 adult safety).",
        "0% Road Tax in Delhi & MH; running cost is 80% lower than any petrol hatchback.",
        "Segment-first ventilated seats, 360-degree camera, and motorized front charging lid.",
        "Instant electric torque provides effortless traffic overtakes without gear changes."
      ],
      cons: [
        "Real-world highway range drops to ~250 km if driving continuously above 90 km/h with AC.",
        "Home charging from a standard 15A socket takes 10-12 hours for a full charge.",
        "Public DC fast charger reliability varies across remote rural highways."
      ],
      bestFor: "Daily commuters doing 40-90 km/day who want zero fuel bills, minimal maintenance, and maximum crash safety."
    },
    variants: [
      {
        id: "smart-standard-range",
        name: "Smart 25 kWh (Standard Range)",
        price: 999000,
        fuel: "EV",
        transmission: "Automatic",
        keyFeatures: ["315 km MIDC Range", "6 Airbags Standard", "ESP", "LED Headlamps", "Multi-mode Braking Regen"],
        isVFM: false,
        aiDecoderNote: "Sub-₹10L headline price. Skips fast DC charging and touchscreen. Better to upgrade to Adventure."
      },
      {
        id: "adventure-long-range",
        name: "Adventure Long Range 35 kWh",
        price: 1199000,
        fuel: "EV",
        transmission: "Automatic",
        keyFeatures: ["421 km MIDC Range", "10.25-inch Screen", "Fast DC Charging Support", "Cruise Control", "Hill Descent Control"],
        isVFM: true,
        aiDecoderNote: "⭐ Value For Money Champion: Unlocks the larger 35 kWh liquid-cooled battery pack, 290 km real-world range, and 50kW fast DC charging for just ₹2L more."
      },
      {
        id: "empowered-plus-s-lr",
        name: "Empowered+ S Long Range (Sunroof)",
        price: 1329000,
        fuel: "EV",
        transmission: "Automatic",
        keyFeatures: ["Voice-assisted Sunroof", "Ventilated Front Seats", "360-Degree Camera", "Air Purifier", "16-inch Diamond Alloys"],
        isVFM: true,
        aiDecoderNote: "⭐ Tech Marvel: Ventilated seats and 360-degree camera in a compact footprint make city parking and summer heat effortless."
      },
      {
        id: "empowered-plus-7-2kw",
        name: "Empowered+ 7.2 kW AC Charger LR",
        price: 1429000,
        fuel: "EV",
        transmission: "Automatic",
        keyFeatures: ["7.2 kW Home Wallbox Charger Included", "Connected Car Suite", "Arcade.ev App Store", "Wireless Smartphone Charging"],
        isVFM: false,
        aiDecoderNote: "Top trim bundled with the fast 7.2 kW AC home charger that cuts overnight top-ups to under 5 hours."
      }
    ],
    fiveYearCost: {
      fuelCost: 75000,
      serviceCost: 22000,
      insuranceCost: 65000,
      totalFiveYearRunning: 162000,
      annualEstimate: 32400,
      fuelCostPerKm: 1.25
    },
    specs: {
      "engine": {
            "displacement": "Permanent Magnet Synchronous Motor (acti.ev)",
            "engineType": "Pure Electric Liquid-Cooled Gen-2 Permanent Magnet Motor",
            "power": "120 bhp (89 kW)",
            "torque": "190 Nm Instant Electric Torque",
            "cylinders": 0,
            "valves": 0,
            "turbocharger": "No (Direct EV Drive)",
            "transmission": "Single-Speed E-Transmission with Multi-Regen Paddles",
            "drivetrain": "FWD",
            "emissionStandard": "Zero Tailpipe Emissions (Pure Electric)"
      },
      "dimensions": {
            "length": "3857 mm",
            "width": "1742 mm",
            "height": "1633 mm",
            "wheelbase": "2445 mm",
            "groundClearance": "190 mm",
            "kerbWeight": "1215 kg",
            "bootSpace": "366 Litres + 14 Litres Frunk",
            "seatingCapacity": "5 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "35 kWh Prismatic Cell Battery Pack",
            "claimedMileage": "421 km MIDC Range",
            "realWorldRange": "290 km Real World"
      },
      "suspensionBrakes": {
            "frontSuspension": "Independent, Lower Wishbone, McPherson Strut with Coil Spring",
            "rearSuspension": "Semi-Independent Twist Beam with Dual Path Strut",
            "frontBrakes": "All-4 Disc Brakes",
            "rearBrakes": "Disc",
            "steeringType": "Electric Power Steering with City & Sport Modes",
            "turningRadius": "4.9 Metres",
            "tyres": "195/60 R16 Low Rolling Resistance Alloys",
            "spareWheel": "Puncture Repair Kit + Space Saver"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 5-Star Bharat NCAP (Highest Ever Score 31.46/32 Adult)",
            "airbags": "6 Airbags Standard Across All Variants",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": true,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": true,
            "adas": false
      },
      "exterior": {
            "sunroof": "Voice-Assisted Electric Sunroof",
            "headlamps": "Smart Digital Bi-LED Projector Headlamps",
            "drls": "Smart Digital LED Front Light Bar with Charging Status",
            "tailLamps": "Connected LED Signature Tail Lamps",
            "fogLamps": "Front LED Fog Lamps with Cornering Function",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "16-inch Hyper-Style Aerodynamic Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Eco-Friendly Premium Leatherette",
            "ventilatedSeats": true,
            "driverSeatAdjust": "6-Way Height Adjustable Driver Seat",
            "climateControl": "Fully Automatic AC with Electro-Hydraulic Compressor",
            "rearAcVents": true,
            "cruiseControl": true,
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": "Air Purifier with PM2.5 Micro Filter",
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "10.25-inch Cinematic Touchscreen by HARMAN",
            "digitalCluster": "10.25-inch Full Digital Instrument Cluster with Full Map View",
            "speakers": "HARMAN 6-Speaker System with Custom EV Acoustic Tuning",
            "wirelessCarPlay": true,
            "connectedTech": "ZConnect App with Remote AC, Geo-Fencing & Charging Locator",
            "usbPorts": "Type-A & 45W Fast Type-C Charger"
      }
},
    userRatings: {
      "overall": 4.8,
      "totalReviews": "890 Verified Owners",
      "breakdown": {
            "exterior": 4.7,
            "performance": 4.8,
            "comfort": 4.6,
            "vfm": 4.9,
            "mileage": 5
      },
      "topReview": {
            "author": "Dr. Ananya Mathur",
            "verified": true,
            "headline": "₹1.25/km Running Cost & 5-Star Crash Protection",
            "text": "Replaced our petrol runabout with the Punch EV. Monthly electricity bill for 1,400 km commute is barely ₹1,600! Instant electric surge makes city overtakes effortless.",
            "ownershipMonths": 5
      }
}
  },
  {
    id: "maruti-suzuki-brezza",
    name: "Maruti Suzuki Brezza",
    brand: "Maruti Suzuki",
    bodyType: "Compact SUV",
    tagline: "Bulletproof Reliability, Low Maintenance & 19.8 kmpl Hybrid Efficiency",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/212741/brezza-exterior-right-front-three-quarter-33.png?isig=0&q=80",
    exShowroomPrice: {
      min: 834000,
      max: 1414000,
      display: "₹8.34 - 14.14 Lakh"
    },
    safetyRating: "★ 4-Star Global NCAP",
    safetyScore: 89,
    fuelTypes: ["Petrol", "CNG"],
    transmissions: ["Manual", "Automatic"],
    mileage: "19.89 kmpl (Petrol) / 25.51 km/kg (CNG)",
    waitingPeriod: "2-4 Weeks in Delhi",
    currentDiscount: "₹30,000 Consumer Offer + ₹15,000 Scrappage Bonus",
    discountAmount: 45000,
    seatingCapacity: "5 Seater",
    groundClearance: "198 mm",
    bootSpace: "328 Litres",
    colors: [
      { name: "Pearl Arctic White", hex: "#F9FAFB", border: "#E5E7EB" },
      { name: "Splendid Silver", hex: "#D1D5DB", border: "#9CA3AF" },
      { name: "Magma Grey", hex: "#4B5563", border: "#374151" },
      { name: "Brave Khaki", hex: "#78716C", border: "#57534E" },
      { name: "Sizzling Red Dual-Tone", hex: "#991B1B", border: "#7F1D1D" }
    ],
    aiVerdict: {
      summary: "Zero headaches, lowest maintenance cost in India, and bulletproof 4-cylinder K15C engine.",
      pros: [
        "Unbeatable peace of mind: 4,000+ Maruti service touchpoints across every Indian tehsil.",
        "Refined 4-cylinder 1.5L naturally aspirated petrol engine with zero vibrations.",
        "Smooth 6-speed torque converter automatic is far more reliable than complex dual-clutches.",
        "Factory-fitted CNG option offers ultra-frugal ₹2.5/km highway running cost."
      ],
      cons: [
        "Lacks the aggressive turbocharged mid-range acceleration of Nexon and Creta.",
        "Interior plastic quality feels slightly utilitarian in comparison to rivals.",
        "Boot space is on the lower side at 328 Litres."
      ],
      bestFor: "Pragmatic families seeking a bulletproof 10-year ownership vehicle with minimal service bills."
    },
    variants: [
      {
        id: "lxi-petrol",
        name: "LXi 1.5 Petrol MT",
        price: 834000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["ESC & Hill Hold Assist", "Rear AC Vents", "All Power Windows", "ISOFIX Child Anchors", "Projector Headlamps"],
        isVFM: false,
        aiDecoderNote: "Budget baseline trim. Misses wheel covers, factory infotainment, and rear headrests."
      },
      {
        id: "vxi-petrol-mt",
        name: "VXi 1.5 Petrol MT",
        price: 969000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["7-inch SmartPlay Screen", "Wireless Android Auto / Apple CarPlay", "Automatic Climate Control", "Electrically Folding ORVMs"],
        isVFM: true,
        aiDecoderNote: "⭐ High Volume VFM: Under ₹10 Lakh with climate control, factory touchscreen, and smartphone sync."
      },
      {
        id: "zxi-petrol-at",
        name: "ZXi 1.5 Petrol 6-Speed AT",
        price: 1254000,
        fuel: "Petrol",
        transmission: "Automatic",
        keyFeatures: ["6-Speed Torque Converter", "Paddle Shifters", "Electric Sunroof", "LED Dual-Chamber Headlamps", "Push Button Start"],
        isVFM: true,
        aiDecoderNote: "⭐ Smooth City Commuter: The 6-speed torque converter is indestructible and far more reliable than delicate dry-clutch automatics."
      },
      {
        id: "zxi-plus-at-dual-tone",
        name: "ZXi+ 1.5 Petrol AT Dual Tone",
        price: 1414000,
        fuel: "Petrol",
        transmission: "Automatic",
        keyFeatures: ["Head-Up Display (HUD)", "360 View Camera", "Arkamys Sound System", "9-inch SmartPlay Pro+ Screen", "Wireless Charger"],
        isVFM: false,
        aiDecoderNote: "Feature packed, but at ₹14.14L it knocks on the doors of bigger midsize SUVs."
      }
    ],
    fiveYearCost: {
      fuelCost: 350000,
      serviceCost: 28000,
      insuranceCost: 82000,
      totalFiveYearRunning: 460000,
      annualEstimate: 92000,
      fuelCostPerKm: 5.2
    },
    specs: {
      "engine": {
            "displacement": "1462 cc",
            "engineType": "1.5L K15C DualJet Dual VVT Smart Hybrid",
            "power": "102 bhp @ 6000 rpm",
            "torque": "137 Nm @ 4400 rpm",
            "cylinders": 4,
            "valves": 16,
            "turbocharger": "No (Naturally Aspirated)",
            "transmission": "6-Speed AISIN Torque Converter Automatic with Paddle Shifters / 5MT",
            "drivetrain": "FWD",
            "emissionStandard": "BS6 Phase 2 (RDE Compliant)"
      },
      "dimensions": {
            "length": "3995 mm",
            "width": "1790 mm",
            "height": "1685 mm",
            "wheelbase": "2500 mm",
            "groundClearance": "198 mm",
            "kerbWeight": "1150 kg",
            "bootSpace": "328 Litres",
            "seatingCapacity": "5 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "48 Litres",
            "claimedMileage": "19.89 kmpl (Petrol) / 25.51 km/kg (CNG)",
            "realWorldRange": "790 km"
      },
      "suspensionBrakes": {
            "frontSuspension": "McPherson Strut & Coil Spring",
            "rearSuspension": "Torsion Beam & Coil Spring",
            "frontBrakes": "Ventilated Disc",
            "rearBrakes": "Drum",
            "steeringType": "Electric Power Steering",
            "turningRadius": "5.0 Metres",
            "tyres": "215/60 R16 Precision Cut Alloys",
            "spareWheel": "Full Size Steel Wheel (215/60 R16)"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 4-Star Global NCAP (Proven Suzuki TECT Platform)",
            "airbags": "6 Airbags (Front, Side, Curtain on Top Trims)",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": false,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": false,
            "adas": false
      },
      "exterior": {
            "sunroof": "Electric Sunroof with Anti-Pinch",
            "headlamps": "Dual LED Projector Headlamps",
            "drls": "Twin L-Shaped LED Daytime Running Lights",
            "tailLamps": "Full Geometric LED Tail Lamps",
            "fogLamps": "LED Front Fog Lamps",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "16-inch Precision Cut Dual-Tone Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Dual Tone Black & New Age Brown Fabric",
            "ventilatedSeats": false,
            "driverSeatAdjust": "Height Adjustable Driver Seat",
            "climateControl": "Automatic Climate Control with Rear Vents",
            "rearAcVents": true,
            "cruiseControl": true,
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": false,
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "9-inch SmartPlay Pro+ Touchscreen Audio",
            "digitalCluster": "Colour TFT Multi-Information Display",
            "speakers": "Surround Sense Audio powered by ARKAMYS (6 Speakers)",
            "wirelessCarPlay": true,
            "connectedTech": "Suzuki Connect with 40+ Features & Alexa Skill",
            "usbPorts": "Front Type-A & Type-C Fast Chargers"
      }
},
    userRatings: {
      "overall": 4.5,
      "totalReviews": "4,120 Verified Owners",
      "breakdown": {
            "exterior": 4.4,
            "performance": 4.2,
            "comfort": 4.6,
            "vfm": 4.8,
            "mileage": 4.9
      },
      "topReview": {
            "author": "Ramanathan Iyer",
            "verified": true,
            "headline": "Zero Maintenance Headaches & 19 kmpl Fuel Economy",
            "text": "Maruti's 4-cylinder engine is smooth and vibration-free. First service cost was just ₹2,200. The Heads-Up Display and 360-degree camera make city driving remarkably easy.",
            "ownershipMonths": 11
      }
}
  },
  {
    id: "toyota-hyryder",
    name: "Toyota Urban Cruiser Hyryder",
    brand: "Toyota",
    bodyType: "SUV",
    tagline: "India's True Strong-Hybrid SUV Delivering 27.97 kmpl Mileage",
    image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/124027/hyryder-exterior-right-front-three-quarter-74.png?isig=0&q=80",
    exShowroomPrice: {
      min: 1114000,
      max: 2019000,
      display: "₹11.14 - 20.19 Lakh"
    },
    safetyRating: "★ 4-Star Expected (Global-C Platform)",
    safetyScore: 91,
    fuelTypes: ["Hybrid", "Petrol", "CNG"],
    transmissions: ["Automatic", "Manual"],
    mileage: "27.97 kmpl (Strong Hybrid) / 21.12 kmpl (Petrol MT)",
    waitingPeriod: "5-7 Weeks in Delhi",
    currentDiscount: "₹40,000 Hybrid Promotion Voucher",
    discountAmount: 40000,
    seatingCapacity: "5 Seater",
    groundClearance: "210 mm",
    bootSpace: "265 Litres (Hybrid) / 373L (Mild Hybrid)",
    colors: [
      { name: "Cafe White", hex: "#FFFFFF", border: "#E5E7EB" },
      { name: "Enticing Silver", hex: "#D1D5DB", border: "#9CA3AF" },
      { name: "Midnight Black", hex: "#111827", border: "#000000" },
      { name: "Cave Black Dual-Tone", hex: "#1F2937", border: "#111827" },
      { name: "Sporting Red", hex: "#991B1B", border: "#7F1D1D" }
    ],
    aiVerdict: {
      summary: "The ultimate fuel-saving machine. 50-60% of city driving happens in silent pure EV mode without plugging in.",
      pros: [
        "Astounding 27.97 kmpl real-world mileage slashes monthly petrol bills by half.",
        "Toyota's global hybrid reliability backed by an 8-Year / 160,000 km battery warranty.",
        "Silent pure-EV electric crawl in bumper-to-bumper city jams without range anxiety.",
        "Substantial 210mm ground clearance and optional AWD system."
      ],
      cons: [
        "Boot space is compromised in Strong Hybrid variants due to the battery pack placement.",
        "Engine note can sound loud (CVT rubber-band effect) during full throttle acceleration.",
        "Cabin plastics are shared with Maruti Brezza and feel modest for a ₹22L vehicle."
      ],
      bestFor: "High-mileage urban commuters driving over 1,500 km/month who want hybrid economy without plugging in."
    },
    variants: [
      {
        id: "e-mild-hybrid",
        name: "E 1.5 NeoDrive Mild Hybrid MT",
        price: 1114000,
        fuel: "Petrol",
        transmission: "Manual",
        keyFeatures: ["All-wheel Disc Brakes", "Vehicle Stability Control", "Keyless Entry & Push Start", "LED DRLs & Tail lamps"],
        isVFM: false,
        aiDecoderNote: "Standard mild-hybrid petrol. Does not include Toyota's legendary strong hybrid powertrain."
      },
      {
        id: "s-hybrid-ecvt",
        name: "S 1.5 Strong Hybrid e-CVT",
        price: 1666000,
        fuel: "Hybrid",
        transmission: "Automatic",
        keyFeatures: ["27.97 kmpl Strong Hybrid Powertrain", "EV Driving Mode", "7-inch Digital Cluster", "9-inch Touchscreen", "Cruise Control"],
        isVFM: true,
        aiDecoderNote: "⭐ Most Accessible Strong Hybrid in India: Gives you 28 kmpl real-world mileage and silent EV city crawl under ₹17 Lakh."
      },
      {
        id: "g-hybrid-ecvt",
        name: "G 1.5 Strong Hybrid e-CVT",
        price: 1869000,
        fuel: "Hybrid",
        transmission: "Automatic",
        keyFeatures: ["Panoramic Sunroof", "Head-Up Display", "Wireless Charging", "Full LED Headlamps", "Auto-folding Mirrors"],
        isVFM: true,
        aiDecoderNote: "⭐ The Complete Package: Adds the panoramic glass roof, HUD, and wireless charging for a pure luxury feel."
      },
      {
        id: "v-hybrid-ecvt",
        name: "V 1.5 Strong Hybrid e-CVT",
        price: 2019000,
        fuel: "Hybrid",
        transmission: "Automatic",
        keyFeatures: ["Ventilated Leather Seats", "360-Degree Camera", "TPMS", "Premium Arkamys Audio", "Paddle Regeneration"],
        isVFM: false,
        aiDecoderNote: "Flagship luxury hybrid with ventilated front seats for hot weather comfort."
      }
    ],
    fiveYearCost: {
      fuelCost: 245000,
      serviceCost: 34000,
      insuranceCost: 98000,
      totalFiveYearRunning: 377000,
      annualEstimate: 75400,
      fuelCostPerKm: 3.8
    },
    specs: {
      "engine": {
            "displacement": "1490 cc",
            "engineType": "1.5L TNGA Atkinson Cycle Strong Hybrid + AC Synchronous Motor",
            "power": "114 bhp (Combined Hybrid System)",
            "torque": "122 Nm Engine + 141 Nm Electric Motor",
            "cylinders": 3,
            "valves": 12,
            "turbocharger": "No (Self-Charging Strong Hybrid)",
            "transmission": "e-CVT (Electronic Continuously Variable Transmission)",
            "drivetrain": "FWD / Optional All-Wheel Drive (NeoDrive MT)",
            "emissionStandard": "BS6 Phase 2 (RDE Compliant)"
      },
      "dimensions": {
            "length": "4365 mm",
            "width": "1795 mm",
            "height": "1645 mm",
            "wheelbase": "2600 mm",
            "groundClearance": "210 mm",
            "kerbWeight": "1295 kg",
            "bootSpace": "265 Litres (Hybrid Battery) / 373 Litres (Mild Hybrid)",
            "seatingCapacity": "5 Seater",
            "doors": "5 Doors"
      },
      "capacity": {
            "fuelTankCapacity": "45 Litres",
            "claimedMileage": "27.97 kmpl (Strong Hybrid)",
            "realWorldRange": "980 km"
      },
      "suspensionBrakes": {
            "frontSuspension": "McPherson Strut with Coil Spring",
            "rearSuspension": "Torsion Beam with Coil Spring",
            "frontBrakes": "Ventilated Disc",
            "rearBrakes": "Disc (All-4 Discs Standard)",
            "steeringType": "Electric Power Steering (Tilt & Telescopic)",
            "turningRadius": "5.4 Metres",
            "tyres": "215/60 R17 Dual-Tone Machined Alloys",
            "spareWheel": "Steel Spare Wheel"
      }
},
    featuresDetailed: {
      "safety": {
            "crashRating": "★ 4-Star Expected (Based on Suzuki Global-C Platform)",
            "airbags": "6 Airbags (Front, Side, Curtain)",
            "esp": true,
            "hillHold": true,
            "tractionControl": true,
            "tpms": true,
            "isofix": true,
            "camera360": true,
            "blindSpotMonitor": false,
            "adas": false
      },
      "exterior": {
            "sunroof": "Dual-Pane Panoramic Glass Sunroof",
            "headlamps": "Split-Type Full LED Projector Headlamps",
            "drls": "Twin LED Daytime Running Lights with Crystal Acrylic Grille",
            "tailLamps": "Full LED C-Shaped Tail Lamps",
            "fogLamps": "LED Front Fog Lamps",
            "roofRails": true,
            "rearSpoiler": true,
            "alloyWheels": "17-inch Dual-Tone Machined Alloys",
            "bodyColouredBumpers": true
      },
      "interior": {
            "upholstery": "Dual-Tone Black & Bordeaux Leatherette with Metal Accents",
            "ventilatedSeats": true,
            "driverSeatAdjust": "Height Adjustable Driver Seat",
            "climateControl": "Automatic Climate Control with PM2.5 Filter",
            "rearAcVents": true,
            "cruiseControl": true,
            "pushStart": true,
            "wirelessCharger": true,
            "airPurifier": true,
            "ambientLighting": true
      },
      "infotainment": {
            "touchscreen": "9-inch HD Smart Playcast Touchscreen",
            "digitalCluster": "7-inch Full Colour TFT Multi-Info Display + Heads-Up Display (HUD)",
            "speakers": "Arkamys Premium Surround Sound (6 Speakers)",
            "wirelessCarPlay": true,
            "connectedTech": "Toyota i-Connect with 55+ Remote Features & Smartwatch Connectivity",
            "usbPorts": "Front & Rear Type-A and Type-C Fast Chargers"
      }
},
    userRatings: {
      "overall": 4.7,
      "totalReviews": "1,890 Verified Owners",
      "breakdown": {
            "exterior": 4.6,
            "performance": 4.4,
            "comfort": 4.7,
            "vfm": 4.8,
            "mileage": 5
      },
      "topReview": {
            "author": "Kewal Krishan B.",
            "verified": true,
            "headline": "28 kmpl Highway Mileage & 8-Year Battery Peace of Mind",
            "text": "Driven 22,000 km in 9 months. Tank-to-tank mileage in Delhi city traffic never drops below 26 kmpl! Pure EV mode in bumper-to-bumper jams is whisper-quiet.",
            "ownershipMonths": 9
      }
}
  }
];

// Quick preset filter categories
export const BUDGET_FILTERS = [
  { id: "all", label: "All Cars" },
  { id: "under-10l", label: "Under ₹10L", max: 1000000 },
  { id: "10l-15l", label: "₹10L - ₹15L", min: 1000000, max: 1500000 },
  { id: "15l-25l", label: "₹15L - ₹25L", min: 1500000, max: 2500000 },
  { id: "ev", label: "Electric (EV)", fuel: "EV" },
  { id: "safety-5", label: "5-Star Safety Only", minSafety: 95 }
];

// Interactive Prompt Chips for AI Search Box
export const AI_PROMPT_CHIPS = [
  {
    label: "Family of 5, budget ₹15L, city driving + sunroof",
    prompt: "Family of 5, budget ₹15L, city driving + sunroof",
    matchedCarIds: ["tata-nexon", "hyundai-creta", "maruti-suzuki-brezza"],
    bestPickId: "tata-nexon",
    matchScore: 98,
    aiReasoning: "Tata Nexon Pure S / Creative DCA offers 5-Star Bharat NCAP safety, plush electric sunroof, high ground clearance, and fits comfortably within your ₹15L on-road ceiling."
  },
  {
    label: "Safest SUV under ₹12L with low maintenance",
    prompt: "Safest SUV under ₹12L with low maintenance",
    matchedCarIds: ["tata-nexon", "maruti-suzuki-brezza"],
    bestPickId: "tata-nexon",
    matchScore: 96,
    aiReasoning: "Tata Nexon features a 5-Star Bharat NCAP crash safety rating and 6 airbags standard. If lowest service bills take priority, Maruti Brezza VXi is an equally solid 4-star alternative."
  },
  {
    label: "EV vs Petrol for 50km daily commute",
    prompt: "EV vs Petrol for 50km daily commute",
    matchedCarIds: ["tata-punch-ev", "toyota-hyryder"],
    bestPickId: "tata-punch-ev",
    matchScore: 99,
    aiReasoning: "With a 50km daily commute (1,500 km/month), Tata Punch EV slashes running costs to ₹1,800/month vs ₹11,500/month for a petrol car, saving you ₹5.8 Lakhs over 5 years with 0% road tax in Delhi."
  },
  {
    label: "High speed highway touring & 200PS punch",
    prompt: "High speed highway touring & 200PS punch",
    matchedCarIds: ["mahindra-xuv700"],
    bestPickId: "mahindra-xuv700",
    matchScore: 97,
    aiReasoning: "Mahindra XUV700 AX5/AX7 with 200 PS mStallion Turbo and Level-2 ADAS delivers unmatched expressway stability and effortless overtaking prowess."
  }
];

// Indian Cities & Tax Calculation Rules
export const CITIES_CONFIG = {
  delhi: {
    name: "Delhi (NCT)",
    state: "Delhi",
    petrolRtoRate: 0.08,    // 8% up to 10L, 10% above
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,        // 0% Delhi EV Policy
    hybridRtoRate: 0.08,
    mcdCharges: 4000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  mumbai: {
    name: "Mumbai",
    state: "Maharashtra",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.13,
    evRtoRate: 0.06,
    hybridRtoRate: 0.11,
    mcdCharges: 2500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.040
  },
  bangalore: {
    name: "Bangalore",
    state: "Karnataka",
    petrolRtoRate: 0.17,    // Highest road tax in India (~17-18%)
    dieselRtoRate: 0.18,
    evRtoRate: 0.04,
    hybridRtoRate: 0.17,
    mcdCharges: 3000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.042
  },
  hyderabad: {
    name: "Hyderabad",
    state: "Telangana",
    petrolRtoRate: 0.12,
    dieselRtoRate: 0.14,
    evRtoRate: 0.11,
    hybridRtoRate: 0.12,
    mcdCharges: 2000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  chennai: {
    name: "Chennai",
    state: "Tamil Nadu",
    petrolRtoRate: 0.13,
    dieselRtoRate: 0.15,
    evRtoRate: 0.00,
    hybridRtoRate: 0.13,
    mcdCharges: 2500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.040
  },
  pune: {
    name: "Pune",
    state: "Maharashtra",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.13,
    evRtoRate: 0.06,
    hybridRtoRate: 0.11,
    mcdCharges: 2000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  kolkata: {
    name: "Kolkata",
    state: "West Bengal",
    petrolRtoRate: 0.10,
    dieselRtoRate: 0.12,
    evRtoRate: 0.00,
    hybridRtoRate: 0.10,
    mcdCharges: 2200,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  ahmedabad: {
    name: "Ahmedabad",
    state: "Gujarat",
    petrolRtoRate: 0.06,    // Gujarat has lower RTO (~6%)
    dieselRtoRate: 0.07,
    evRtoRate: 0.01,
    hybridRtoRate: 0.06,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  jaipur: {
    name: "Jaipur",
    state: "Rajasthan",
    petrolRtoRate: 0.10,
    dieselRtoRate: 0.11,
    evRtoRate: 0.04,
    hybridRtoRate: 0.10,
    mcdCharges: 1800,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  lucknow: {
    name: "Lucknow",
    state: "Uttar Pradesh",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,        // UP EV Subsidy & 0% RTO
    hybridRtoRate: 0.09,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  chandigarh: {
    name: "Chandigarh",
    state: "Chandigarh (UT)",
    petrolRtoRate: 0.06,
    dieselRtoRate: 0.08,
    evRtoRate: 0.00,
    hybridRtoRate: 0.06,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  kochi: {
    name: "Kochi",
    state: "Kerala",
    petrolRtoRate: 0.13,
    dieselRtoRate: 0.15,
    evRtoRate: 0.05,
    hybridRtoRate: 0.13,
    mcdCharges: 2000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.041
  },
  indore: {
    name: "Indore",
    state: "Madhya Pradesh",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.12,
    evRtoRate: 0.02,
    hybridRtoRate: 0.11,
    mcdCharges: 1700,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  surat: {
    name: "Surat",
    state: "Gujarat",
    petrolRtoRate: 0.06,
    dieselRtoRate: 0.07,
    evRtoRate: 0.01,
    hybridRtoRate: 0.06,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  patna: {
    name: "Patna",
    state: "Bihar",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  bhubaneswar: {
    name: "Bhubaneswar",
    state: "Odisha",
    petrolRtoRate: 0.08,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.08,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  guwahati: {
    name: "Guwahati",
    state: "Assam",
    petrolRtoRate: 0.07,
    dieselRtoRate: 0.08,
    evRtoRate: 0.02,
    hybridRtoRate: 0.07,
    mcdCharges: 1400,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  dehradun: {
    name: "Dehradun",
    state: "Uttarakhand",
    petrolRtoRate: 0.08,
    dieselRtoRate: 0.09,
    evRtoRate: 0.01,
    hybridRtoRate: 0.08,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  goa: {
    name: "Goa (Panaji)",
    state: "Goa",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  bhopal: {
    name: "Bhopal",
    state: "Madhya Pradesh",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.12,
    evRtoRate: 0.02,
    hybridRtoRate: 0.11,
    mcdCharges: 1700,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  coimbatore: {
    name: "Coimbatore",
    state: "Tamil Nadu",
    petrolRtoRate: 0.13,
    dieselRtoRate: 0.15,
    evRtoRate: 0.00,
    hybridRtoRate: 0.13,
    mcdCharges: 2200,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.040
  },
  nagpur: {
    name: "Nagpur",
    state: "Maharashtra",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.13,
    evRtoRate: 0.06,
    hybridRtoRate: 0.11,
    mcdCharges: 2000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  visakhapatnam: {
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    petrolRtoRate: 0.12,
    dieselRtoRate: 0.14,
    evRtoRate: 0.05,
    hybridRtoRate: 0.12,
    mcdCharges: 1800,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  vadodara: {
    name: "Vadodara",
    state: "Gujarat",
    petrolRtoRate: 0.06,
    dieselRtoRate: 0.07,
    evRtoRate: 0.01,
    hybridRtoRate: 0.06,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  ludhiana: {
    name: "Ludhiana",
    state: "Punjab",
    petrolRtoRate: 0.08,
    dieselRtoRate: 0.09,
    evRtoRate: 0.00,
    hybridRtoRate: 0.08,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  agra: {
    name: "Agra",
    state: "Uttar Pradesh",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  nashik: {
    name: "Nashik",
    state: "Maharashtra",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.13,
    evRtoRate: 0.06,
    hybridRtoRate: 0.11,
    mcdCharges: 1800,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  varanasi: {
    name: "Varanasi",
    state: "Uttar Pradesh",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  meerut: {
    name: "Meerut",
    state: "Uttar Pradesh",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  rajkot: {
    name: "Rajkot",
    state: "Gujarat",
    petrolRtoRate: 0.06,
    dieselRtoRate: 0.07,
    evRtoRate: 0.01,
    hybridRtoRate: 0.06,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  amritsar: {
    name: "Amritsar",
    state: "Punjab",
    petrolRtoRate: 0.08,
    dieselRtoRate: 0.09,
    evRtoRate: 0.00,
    hybridRtoRate: 0.08,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  prayagraj: {
    name: "Prayagraj",
    state: "Uttar Pradesh",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  ranchi: {
    name: "Ranchi",
    state: "Jharkhand",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.02,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  jodhpur: {
    name: "Jodhpur",
    state: "Rajasthan",
    petrolRtoRate: 0.10,
    dieselRtoRate: 0.11,
    evRtoRate: 0.04,
    hybridRtoRate: 0.10,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  raipur: {
    name: "Raipur",
    state: "Chhattisgarh",
    petrolRtoRate: 0.08,
    dieselRtoRate: 0.09,
    evRtoRate: 0.01,
    hybridRtoRate: 0.08,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  gwalior: {
    name: "Gwalior",
    state: "Madhya Pradesh",
    petrolRtoRate: 0.11,
    dieselRtoRate: 0.12,
    evRtoRate: 0.02,
    hybridRtoRate: 0.11,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  vijayawada: {
    name: "Vijayawada",
    state: "Andhra Pradesh",
    petrolRtoRate: 0.12,
    dieselRtoRate: 0.14,
    evRtoRate: 0.05,
    hybridRtoRate: 0.12,
    mcdCharges: 1700,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.039
  },
  srinagar: {
    name: "Srinagar",
    state: "Jammu and Kashmir",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  mysore: {
    name: "Mysore",
    state: "Karnataka",
    petrolRtoRate: 0.17,
    dieselRtoRate: 0.18,
    evRtoRate: 0.04,
    hybridRtoRate: 0.17,
    mcdCharges: 2500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.041
  },
  mangalore: {
    name: "Mangalore",
    state: "Karnataka",
    petrolRtoRate: 0.17,
    dieselRtoRate: 0.18,
    evRtoRate: 0.04,
    hybridRtoRate: 0.17,
    mcdCharges: 2500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.041
  },
  thiruvananthapuram: {
    name: "Thiruvananthapuram",
    state: "Kerala",
    petrolRtoRate: 0.13,
    dieselRtoRate: 0.15,
    evRtoRate: 0.05,
    hybridRtoRate: 0.13,
    mcdCharges: 2000,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.041
  },
  udaipur: {
    name: "Udaipur",
    state: "Rajasthan",
    petrolRtoRate: 0.10,
    dieselRtoRate: 0.11,
    evRtoRate: 0.04,
    hybridRtoRate: 0.10,
    mcdCharges: 1600,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  shimla: {
    name: "Shimla",
    state: "Himachal Pradesh",
    petrolRtoRate: 0.06,
    dieselRtoRate: 0.07,
    evRtoRate: 0.00,
    hybridRtoRate: 0.06,
    mcdCharges: 1400,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.037
  },
  jammu: {
    name: "Jammu",
    state: "Jammu and Kashmir",
    petrolRtoRate: 0.09,
    dieselRtoRate: 0.10,
    evRtoRate: 0.00,
    hybridRtoRate: 0.09,
    mcdCharges: 1500,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.038
  },
  pondicherry: {
    name: "Puducherry",
    state: "Puducherry (UT)",
    petrolRtoRate: 0.05,
    dieselRtoRate: 0.06,
    evRtoRate: 0.00,
    hybridRtoRate: 0.05,
    mcdCharges: 1200,
    fastagRegistration: 1500,
    insuranceMultiplier: 0.036
  }
};
